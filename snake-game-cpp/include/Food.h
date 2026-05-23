#pragma once

#include <utility>
#include <vector>

// ============================================================
//  Food — manages the position of the food pellet
// ============================================================
class Food {
public:
    Food();

    // Place food at a random position inside the board that does
    // not overlap any segment of the snake body.
    void generate(int boardWidth, int boardHeight,
                  const std::vector<std::pair<int, int>>& snakeBody);

    // Returns current food position {x, y}
    std::pair<int, int> getPosition() const;

private:
    std::pair<int, int> position_; // {col, row}
};
