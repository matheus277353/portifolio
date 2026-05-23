#include "Board.h"
#include <iostream>
#include <sstream>
#include <vector>
#include <algorithm>

// ============================================================
//  ANSI colour constants
// ============================================================
const std::string Board::RESET      = "\033[0m";
const std::string Board::GREEN_BOLD = "\033[1;32m";
const std::string Board::GREEN      = "\033[0;32m";
const std::string Board::RED_BOLD   = "\033[1;31m";
const std::string Board::YELLOW     = "\033[1;33m";
const std::string Board::CYAN       = "\033[1;36m";
const std::string Board::WHITE      = "\033[1;37m";
const std::string Board::MAGENTA    = "\033[1;35m";

// ============================================================
//  Constructor
// ============================================================
Board::Board(int width, int height)
    : width_(width), height_(height)
{}

// ============================================================
//  clearScreen — ANSI escape sequence (works on Windows 10+
//  with VT100 mode enabled and on all modern Linux terminals)
// ============================================================
void Board::clearScreen()
{
    std::cout << "\033[H\033[J";
    std::cout.flush();
}

// ============================================================
//  Cursor helpers
// ============================================================
void Board::hideCursor()
{
    std::cout << "\033[?25l";
    std::cout.flush();
}

void Board::showCursor()
{
    std::cout << "\033[?25h";
    std::cout.flush();
}

// ============================================================
//  render — draw the full game frame into a string buffer
//  then print it in one shot to minimise flicker.
// ============================================================
void Board::render(const Snake& snake, const Food& food,
                   int score, int highScore, int level) const
{
    const auto& body      = snake.getBody();
    const auto  head      = snake.getHead();
    const auto  foodPos   = food.getPosition();

    // Build a 2-D grid of characters
    // 0 = empty, 1 = border, 2 = head, 3 = body, 4 = food
    enum Cell : char { EMPTY = 0, BORDER, HEAD, BODY, PELLET };
    std::vector<std::vector<Cell>> grid(
        height_ + 2, std::vector<Cell>(width_ + 2, EMPTY));

    // Draw borders
    for (int x = 0; x <= width_ + 1; ++x) {
        grid[0][x]           = BORDER;
        grid[height_ + 1][x] = BORDER;
    }
    for (int y = 0; y <= height_ + 1; ++y) {
        grid[y][0]           = BORDER;
        grid[y][width_ + 1]  = BORDER;
    }

    // Draw food (offset by 1 for border)
    auto [fx, fy] = foodPos;
    if (fx >= 0 && fx < width_ && fy >= 0 && fy < height_) {
        grid[fy + 1][fx + 1] = PELLET;
    }

    // Draw snake body (skip index 0 which is the head)
    for (std::size_t i = 1; i < body.size(); ++i) {
        auto [bx, by] = body[i];
        if (bx >= 0 && bx < width_ && by >= 0 && by < height_) {
            grid[by + 1][bx + 1] = BODY;
        }
    }

    // Draw head (overrides body if overlapping — self-collision visible)
    auto [hx, hy] = head;
    if (hx >= 0 && hx < width_ && hy >= 0 && hy < height_) {
        grid[hy + 1][hx + 1] = HEAD;
    }

    // ---- Build output string ----
    std::ostringstream out;

    // Move cursor to top-left without clearing (reduces flicker)
    out << "\033[H";

    // HUD line
    out << CYAN  << "  Level: " << YELLOW << level
        << CYAN  << "   Score: " << WHITE << score
        << CYAN  << "   Best: "  << MAGENTA << highScore
        << RESET << "\n\n";

    // Grid rows
    for (int row = 0; row < height_ + 2; ++row) {
        out << "  "; // left margin
        for (int col = 0; col < width_ + 2; ++col) {
            switch (grid[row][col]) {
                case BORDER:
                    out << WHITE << '#' << RESET;
                    break;
                case HEAD:
                    out << GREEN_BOLD << 'O' << RESET;
                    break;
                case BODY:
                    out << GREEN << 'o' << RESET;
                    break;
                case PELLET:
                    out << RED_BOLD << '*' << RESET;
                    break;
                default:
                    out << ' ';
                    break;
            }
        }
        out << '\n';
    }

    // Controls hint
    out << "\n" << CYAN
        << "  [W/A/S/D] or [Arrow keys] Move  "
        << "[P] Pause  [Q] Quit"
        << RESET << '\n';

    std::cout << out.str();
    std::cout.flush();
}
