#pragma once

#include "Snake.h"
#include "Food.h"
#include <string>

// ============================================================
//  Board — responsible for rendering the game state to stdout
// ============================================================
class Board {
public:
    // width and height are the INNER play area dimensions
    Board(int width = 40, int height = 20);

    // Render the full frame: borders + snake + food + HUD
    void render(const Snake& snake, const Food& food,
                int score, int highScore, int level) const;

    // Clear the terminal screen (ANSI or system())
    static void clearScreen();

    // Hide / show the terminal cursor (for cleaner rendering)
    static void hideCursor();
    static void showCursor();

    int getWidth()  const { return width_;  }
    int getHeight() const { return height_; }

private:
    int width_;
    int height_;

    // ANSI colour helper strings
    static const std::string RESET;
    static const std::string GREEN_BOLD;
    static const std::string GREEN;
    static const std::string RED_BOLD;
    static const std::string YELLOW;
    static const std::string CYAN;
    static const std::string WHITE;
    static const std::string MAGENTA;
};
