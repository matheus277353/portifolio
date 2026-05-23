#pragma once

#include "Snake.h"
#include "Food.h"
#include "Board.h"
#include <string>

// ============================================================
//  Game — master controller that wires everything together
// ============================================================
class Game {
public:
    Game();

    // Main entry point: show menu, run game loops, etc.
    void run();

private:
    // ---- Core objects ----------------------------------------
    Snake  snake_;
    Food   food_;
    Board  board_;

    // ---- State -----------------------------------------------
    int  score_;
    int  highScore_;
    int  level_;
    bool gameOver_;
    bool running_;
    bool paused_;

    // ---- High-score persistence ------------------------------
    static const std::string HIGH_SCORE_FILE;

    void saveHighScore() const;
    void loadHighScore();

    // ---- Game flow -------------------------------------------
    void showMenu();
    void showHowToPlay() const;
    void showHighScore()  const;

    void startGame();          // initialise/reset state and enter game loop
    void gameLoop();           // main loop: input → update → render
    void update();             // advance game state one tick
    void handleInput();        // non-blocking key read
    void checkCollisions();    // wall + self + food collisions
    void showGameOver() const; // game-over screen

    // ---- Helpers --------------------------------------------
    int  computeDelay() const; // frame delay in milliseconds (decreases with level)
    void sleepMs(int ms) const;
    int  readKey();            // returns -1 if no key, or the key code
};
