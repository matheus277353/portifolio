#include "Food.h"
#include <cstdlib>   // rand()
#include <algorithm> // std::find

// ============================================================
//  Food::Food — initialise at an invalid position; call
//  generate() before the first render.
// ============================================================
Food::Food() : position_({ -1, -1 }) {}

// ============================================================
//  generate — pick a random cell that is inside the board and
//  not occupied by any snake segment.
// ============================================================
void Food::generate(int boardWidth, int boardHeight,
                    const std::vector<std::pair<int, int>>& snakeBody)
{
    // Build a list of all free cells so we don't get stuck in
    // an infinite retry loop when the board is nearly full.
    std::vector<std::pair<int, int>> freeCells;
    freeCells.reserve(boardWidth * boardHeight);

    for (int y = 0; y < boardHeight; ++y) {
        for (int x = 0; x < boardWidth; ++x) {
            std::pair<int,int> cell{x, y};
            if (std::find(snakeBody.begin(), snakeBody.end(), cell)
                    == snakeBody.end()) {
                freeCells.push_back(cell);
            }
        }
    }

    if (freeCells.empty()) {
        // Edge case: board is completely full — keep current position
        return;
    }

    // Pick a random free cell
    int idx    = rand() % static_cast<int>(freeCells.size());
    position_  = freeCells[idx];
}

// ============================================================
//  getPosition
// ============================================================
std::pair<int, int> Food::getPosition() const
{
    return position_;
}
