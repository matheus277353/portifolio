#pragma once

#include <vector>
#include <utility>

// ============================================================
//  Direction — cardinal directions the snake can face
// ============================================================
enum class Direction {
    UP,
    DOWN,
    LEFT,
    RIGHT
};

// ============================================================
//  Snake — manages the snake's body, movement and growth
// ============================================================
class Snake {
public:
    // Construct a snake of initial length 3, centred at (startX, startY)
    Snake(int startX, int startY, int initialLength = 3);

    // Move the snake one step in the current direction.
    // Returns false if the move resulted in a self-collision.
    bool move();

    // Grow the snake by one segment (skip the tail removal next step)
    void grow();

    // Request a direction change; ignores 180-degree reversals
    void changeDirection(Direction newDir);

    // True if the head overlaps any body segment (self-collision)
    bool checkSelfCollision() const;

    // True if the head is outside the board boundaries
    bool checkWallCollision(int boardWidth, int boardHeight) const;

    // ---- Accessors ------------------------------------------------
    std::pair<int, int> getHead()   const;
    const std::vector<std::pair<int, int>>& getBody() const;
    int                 getLength() const;
    Direction           getDirection() const;

    // Reset snake to starting state
    void reset(int startX, int startY, int initialLength = 3);

private:
    std::vector<std::pair<int, int>> body_;   // body_[0] is the head
    Direction                        dir_;
    bool                             growing_; // eat flag: skip tail trim once
};
