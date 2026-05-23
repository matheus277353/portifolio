#include "Snake.h"
#include <stdexcept>

// ============================================================
//  Snake::Snake — build an initial body of `initialLength`
//  segments going leftward from (startX, startY).
// ============================================================
Snake::Snake(int startX, int startY, int initialLength)
    : dir_(Direction::RIGHT), growing_(false)
{
    reset(startX, startY, initialLength);
}

// ------------------------------------------------------------
void Snake::reset(int startX, int startY, int initialLength)
{
    body_.clear();
    growing_ = false;
    dir_     = Direction::RIGHT;

    // Head at (startX, startY), tail extends to the left
    for (int i = 0; i < initialLength; ++i) {
        body_.push_back({ startX - i, startY });
    }
}

// ============================================================
//  move — advance the snake one step in the current direction.
//  Returns false if a self-collision is detected after moving.
// ============================================================
bool Snake::move()
{
    auto [hx, hy] = body_.front(); // current head

    // Compute new head position
    switch (dir_) {
        case Direction::UP:    hy -= 1; break;
        case Direction::DOWN:  hy += 1; break;
        case Direction::LEFT:  hx -= 1; break;
        case Direction::RIGHT: hx += 1; break;
    }

    // Insert new head at the front
    body_.insert(body_.begin(), { hx, hy });

    // Only remove tail when NOT growing
    if (!growing_) {
        body_.pop_back();
    } else {
        growing_ = false; // reset grow flag after one extra segment
    }

    return !checkSelfCollision();
}

// ============================================================
//  grow — signal that the snake should gain one segment next tick
// ============================================================
void Snake::grow()
{
    growing_ = true;
}

// ============================================================
//  changeDirection — ignore 180-degree reversals
// ============================================================
void Snake::changeDirection(Direction newDir)
{
    // Prevent direct reversal
    if (newDir == Direction::UP    && dir_ == Direction::DOWN)  return;
    if (newDir == Direction::DOWN  && dir_ == Direction::UP)    return;
    if (newDir == Direction::LEFT  && dir_ == Direction::RIGHT) return;
    if (newDir == Direction::RIGHT && dir_ == Direction::LEFT)  return;

    dir_ = newDir;
}

// ============================================================
//  checkSelfCollision — does the head overlap any body segment?
// ============================================================
bool Snake::checkSelfCollision() const
{
    if (body_.size() <= 1) return false;

    const auto& head = body_.front();
    // Compare head against every segment except itself (index 0)
    for (std::size_t i = 1; i < body_.size(); ++i) {
        if (body_[i] == head) return true;
    }
    return false;
}

// ============================================================
//  checkWallCollision — is the head outside the play area?
//  The play area is [0, boardWidth-1] x [0, boardHeight-1].
// ============================================================
bool Snake::checkWallCollision(int boardWidth, int boardHeight) const
{
    const auto [hx, hy] = body_.front();
    return (hx < 0 || hx >= boardWidth ||
            hy < 0 || hy >= boardHeight);
}

// ============================================================
//  Accessors
// ============================================================
std::pair<int, int> Snake::getHead() const
{
    return body_.front();
}

const std::vector<std::pair<int, int>>& Snake::getBody() const
{
    return body_;
}

int Snake::getLength() const
{
    return static_cast<int>(body_.size());
}

Direction Snake::getDirection() const
{
    return dir_;
}
