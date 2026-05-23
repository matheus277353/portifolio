#include "Game.h"
#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <cstdlib>   // rand(), srand()
#include <ctime>     // time()
#include <algorithm> // std::max

// ---- Platform-specific includes for non-blocking input ----
#ifdef _WIN32
#  include <conio.h>    // _kbhit(), _getch()
#  include <windows.h>  // Sleep()
#else
#  include <termios.h>
#  include <unistd.h>
#  include <fcntl.h>
#  include <sys/select.h>
#endif

// ============================================================
//  ANSI colour helpers (local to this TU)
// ============================================================
namespace {
    const std::string RESET      = "\033[0m";
    const std::string GREEN_BOLD = "\033[1;32m";
    const std::string RED_BOLD   = "\033[1;31m";
    const std::string YELLOW     = "\033[1;33m";
    const std::string CYAN       = "\033[1;36m";
    const std::string WHITE      = "\033[1;37m";
    const std::string MAGENTA    = "\033[1;35m";
    const std::string BLUE_BOLD  = "\033[1;34m";

// ---- Linux raw-mode helpers --------------------------------
#ifndef _WIN32
    struct termios origTermios;

    void enableRawMode() {
        tcgetattr(STDIN_FILENO, &origTermios);
        struct termios raw = origTermios;
        raw.c_lflag &= ~(ECHO | ICANON);
        raw.c_cc[VMIN]  = 0;
        raw.c_cc[VTIME] = 0;
        tcsetattr(STDIN_FILENO, TCSANOW, &raw);
    }

    void disableRawMode() {
        tcsetattr(STDIN_FILENO, TCSANOW, &origTermios);
    }

    // Returns -1 if no key available, otherwise the byte read
    int kbhitLinux() {
        fd_set fds;
        FD_ZERO(&fds);
        FD_SET(STDIN_FILENO, &fds);
        struct timeval tv{0, 0};
        return select(STDIN_FILENO + 1, &fds, nullptr, nullptr, &tv);
    }
#endif

    // Windows: enable VT100 sequences so ANSI codes render correctly
#ifdef _WIN32
    void enableWindowsAnsi() {
        HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
        if (hOut != INVALID_HANDLE_VALUE) {
            DWORD dwMode = 0;
            if (GetConsoleMode(hOut, &dwMode)) {
                dwMode |= ENABLE_VIRTUAL_TERMINAL_PROCESSING;
                SetConsoleMode(hOut, dwMode);
            }
        }
    }
#endif
} // anonymous namespace

// ============================================================
//  High-score file
// ============================================================
const std::string Game::HIGH_SCORE_FILE = "highscore.txt";

// ============================================================
//  Constructor
// ============================================================
Game::Game()
    : snake_(20, 10, 3),
      board_(40, 20),
      score_(0),
      highScore_(0),
      level_(1),
      gameOver_(false),
      running_(true),
      paused_(false)
{
    srand(static_cast<unsigned int>(time(nullptr)));
    loadHighScore();

#ifdef _WIN32
    enableWindowsAnsi();
#else
    enableRawMode();
#endif
}

// ============================================================
//  run — entry point: show main menu then react to choice
// ============================================================
void Game::run()
{
    Board::hideCursor();

    while (running_) {
        showMenu();
        int ch = std::cin.get();

        switch (ch) {
            case '1': startGame();       break;
            case '2': showHighScore();   break;
            case '3': showHowToPlay();   break;
            case '4': /* fall-through */
            case 'q': /* fall-through */
            case 'Q': running_ = false;  break;
            default:  break;
        }
    }

    Board::clearScreen();
    Board::showCursor();

#ifndef _WIN32
    disableRawMode();
#endif

    std::cout << CYAN << "\nThanks for playing Snake! 🐍\n" << RESET;
}

// ============================================================
//  showMenu — ASCII-art title + option list
// ============================================================
void Game::showMenu()
{
    Board::clearScreen();
    std::cout <<
        GREEN_BOLD
        << R"(
  ███████╗███╗   ██╗ █████╗ ██╗  ██╗███████╗
  ██╔════╝████╗  ██║██╔══██╗██║ ██╔╝██╔════╝
  ███████╗██╔██╗ ██║███████║█████╔╝ █████╗  
  ╚════██║██║╚██╗██║██╔══██║██╔═██╗ ██╔══╝  
  ███████║██║ ╚████║██║  ██║██║  ██╗███████╗
  ╚══════╝╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝
)"
        << RESET
        << CYAN  << "          C L A S S I C   T E R M I N A L   G A M E\n\n"
        << WHITE << "  ┌─────────────────────────────────┐\n"
        << WHITE << "  │  " << YELLOW << "[1]" << WHITE << " New Game               │\n"
        << WHITE << "  │  " << YELLOW << "[2]" << WHITE << " High Score             │\n"
        << WHITE << "  │  " << YELLOW << "[3]" << WHITE << " How to Play            │\n"
        << WHITE << "  │  " << YELLOW << "[4]" << WHITE << " Exit                   │\n"
        << WHITE << "  └─────────────────────────────────┘\n\n"
        << CYAN  << "  Your choice: " << RESET;
    std::cout.flush();
}

// ============================================================
//  showHowToPlay
// ============================================================
void Game::showHowToPlay() const
{
    Board::clearScreen();
    std::cout <<
        CYAN << "\n  ╔══════════════════════════════════════════╗\n"
             << "  ║           HOW TO PLAY                   ║\n"
             << "  ╚══════════════════════════════════════════╝\n\n"
        << WHITE
        << "  Move:     W/A/S/D  or  Arrow keys\n"
        << "  Pause:    P\n"
        << "  Quit:     Q\n\n"
        << YELLOW
        << "  Objective:\n"
        << WHITE
        << "  Guide the snake to eat food (*) without\n"
        << "  hitting the walls or yourself.\n\n"
        << YELLOW
        << "  Scoring:\n"
        << WHITE
        << "  +10 points per food pellet.\n"
        << "  Every 5 pellets the speed increases.\n\n"
        << GREEN_BOLD << "  O " << GREEN << "o " << WHITE << "= snake   "
        << RED_BOLD << "* " << WHITE << "= food   "
        << WHITE << "# = wall\n\n"
        << CYAN << "  Press ENTER to return to the menu...\n" << RESET;
    std::cout.flush();

    // consume input until ENTER
    std::string dummy;
    std::getline(std::cin, dummy);
    std::getline(std::cin, dummy);
}

// ============================================================
//  showHighScore
// ============================================================
void Game::showHighScore() const
{
    Board::clearScreen();
    std::cout <<
        CYAN   << "\n  ╔══════════════════════════════════════════╗\n"
               << "  ║           HIGH SCORE                    ║\n"
               << "  ╚══════════════════════════════════════════╝\n\n"
        << YELLOW << "       🏆  " << WHITE << highScore_ << "\n\n"
        << CYAN   << "  Press ENTER to return to the menu...\n" << RESET;
    std::cout.flush();

    std::string dummy;
    std::getline(std::cin, dummy);
    std::getline(std::cin, dummy);
}

// ============================================================
//  startGame — reset state and enter the game loop
// ============================================================
void Game::startGame()
{
    int bw = board_.getWidth();
    int bh = board_.getHeight();

    snake_.reset(bw / 2, bh / 2, 3);
    food_.generate(bw, bh, snake_.getBody());

    score_    = 0;
    level_    = 1;
    gameOver_ = false;
    paused_   = false;

    Board::clearScreen();
    gameLoop();
}

// ============================================================
//  gameLoop — tick-based main loop
// ============================================================
void Game::gameLoop()
{
    while (!gameOver_) {
        handleInput();

        if (!paused_) {
            update();
        }

        board_.render(snake_, food_, score_, highScore_, level_);

        if (paused_) {
            std::cout << MAGENTA
                      << "\n  *** PAUSED — press P to resume ***\n"
                      << RESET;
            std::cout.flush();
        }

        sleepMs(computeDelay());
    }

    showGameOver();
}

// ============================================================
//  update — advance game state one tick
// ============================================================
void Game::update()
{
    snake_.move();   // advance position (self-collision checked in checkCollisions)
    checkCollisions();
}

// ============================================================
//  handleInput — non-blocking keyboard read
// ============================================================
void Game::handleInput()
{
    int key = readKey();
    if (key == -1) return;

    // Normalise arrow-key sequences to WASD equivalents
    // Arrow keys on Windows produce two reads: 0 or 224 then the code
    // We handle the extended code directly in readKey().

    switch (key) {
        // ---- Movement ----
        case 'w': case 'W': case 72:  // 72 = UP arrow (Windows extended)
            snake_.changeDirection(Direction::UP);    break;
        case 's': case 'S': case 80:  // 80 = DOWN arrow
            snake_.changeDirection(Direction::DOWN);  break;
        case 'a': case 'A': case 75:  // 75 = LEFT arrow
            snake_.changeDirection(Direction::LEFT);  break;
        case 'd': case 'D': case 77:  // 77 = RIGHT arrow
            snake_.changeDirection(Direction::RIGHT); break;

        // ---- Control ----
        case 'p': case 'P':
            paused_ = !paused_;
            break;
        case 'q': case 'Q':
            gameOver_ = true;
            break;
        default:
            break;
    }
}

// ============================================================
//  checkCollisions — wall, self, and food
// ============================================================
void Game::checkCollisions()
{
    int bw = board_.getWidth();
    int bh = board_.getHeight();

    // Wall collision
    if (snake_.checkWallCollision(bw, bh)) {
        gameOver_ = true;
        return;
    }

    // Self collision
    if (snake_.checkSelfCollision()) {
        gameOver_ = true;
        return;
    }

    // Food collision
    if (snake_.getHead() == food_.getPosition()) {
        snake_.grow();
        score_ += 10;

        // Level up every 5 pellets (score 50, 100, 150, …)
        level_ = 1 + (score_ / 50);

        // Update high score immediately
        if (score_ > highScore_) {
            highScore_ = score_;
            saveHighScore();
        }

        food_.generate(bw, bh, snake_.getBody());
    }
}

// ============================================================
//  showGameOver — display result and ask to replay
// ============================================================
void Game::showGameOver() const
{
    Board::clearScreen();
    std::cout <<
        RED_BOLD
        << R"(
   ██████╗  █████╗ ███╗   ███╗███████╗
  ██╔════╝ ██╔══██╗████╗ ████║██╔════╝
  ██║  ███╗███████║██╔████╔██║█████╗  
  ██║   ██║██╔══██║██║╚██╔╝██║██╔══╝  
  ╚██████╔╝██║  ██║██║ ╚═╝ ██║███████╗
   ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝

   ██████╗ ██╗   ██╗███████╗██████╗ 
  ██╔═══██╗██║   ██║██╔════╝██╔══██╗
  ██║   ██║██║   ██║█████╗  ██████╔╝
  ██║   ██║╚██╗ ██╔╝██╔══╝  ██╔══██╗
  ╚██████╔╝ ╚████╔╝ ███████╗██║  ██║
   ╚═════╝   ╚═══╝  ╚══════╝╚═╝  ╚═╝
)"
        << RESET
        << "\n"
        << YELLOW << "  Final Score : " << WHITE << score_     << "\n"
        << YELLOW << "  High Score  : " << WHITE << highScore_ << "\n"
        << YELLOW << "  Level       : " << WHITE << level_     << "\n"
        << YELLOW << "  Length      : " << WHITE << snake_.getLength() << "\n\n"
        << CYAN   << "  Play again? [Y/N]: " << RESET;
    std::cout.flush();
}

// ============================================================
//  saveHighScore / loadHighScore
// ============================================================
void Game::saveHighScore() const
{
    std::ofstream file(HIGH_SCORE_FILE);
    if (file.is_open()) {
        file << highScore_ << '\n';
    }
}

void Game::loadHighScore()
{
    std::ifstream file(HIGH_SCORE_FILE);
    if (file.is_open()) {
        file >> highScore_;
        if (file.fail()) highScore_ = 0;
    }
}

// ============================================================
//  computeDelay — frame delay in ms; decreases with level
// ============================================================
int Game::computeDelay() const
{
    // Level 1 → 200 ms, each level subtracts 15 ms, minimum 50 ms
    int delay = 200 - (level_ - 1) * 15;
    return std::max(delay, 50);
}

// ============================================================
//  sleepMs
// ============================================================
void Game::sleepMs(int ms) const
{
#ifdef _WIN32
    Sleep(static_cast<DWORD>(ms));
#else
    usleep(static_cast<useconds_t>(ms) * 1000);
#endif
}

// ============================================================
//  readKey — non-blocking key read; returns -1 if no key
// ============================================================
int Game::readKey()
{
#ifdef _WIN32
    if (!_kbhit()) return -1;

    int ch = _getch();
    // Extended / special keys (arrow keys) send 0 or 224 first
    if (ch == 0 || ch == 224) {
        ch = _getch(); // second byte is the actual key code
    }
    return ch;
#else
    if (kbhitLinux() <= 0) return -1;

    unsigned char ch = 0;
    if (read(STDIN_FILENO, &ch, 1) != 1) return -1;

    // Handle ANSI escape sequences for arrow keys
    if (ch == 27) { // ESC
        unsigned char seq[2] = {0, 0};
        if (read(STDIN_FILENO, &seq[0], 1) == 1 && seq[0] == '[') {
            if (read(STDIN_FILENO, &seq[1], 1) == 1) {
                switch (seq[1]) {
                    case 'A': return 72; // UP
                    case 'B': return 80; // DOWN
                    case 'C': return 77; // RIGHT
                    case 'D': return 75; // LEFT
                }
            }
        }
        return -1;
    }
    return ch;
#endif
}
