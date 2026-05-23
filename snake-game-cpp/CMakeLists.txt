cmake_minimum_required(VERSION 3.10)
project(SnakeGame LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# ---- Source files ------------------------------------------------
set(SOURCES
    src/main.cpp
    src/Snake.cpp
    src/Food.cpp
    src/Board.cpp
    src/Game.cpp
)

# ---- Include directories ----------------------------------------
include_directories(include)

# ---- Executable -------------------------------------------------
add_executable(SnakeGame ${SOURCES})

# ---- Compiler warnings ------------------------------------------
if (MSVC)
    target_compile_options(SnakeGame PRIVATE /W4)
else()
    target_compile_options(SnakeGame PRIVATE -Wall -Wextra -Wpedantic)
endif()

# ---- Platform-specific libraries --------------------------------
if (WIN32)
    # Nothing extra needed; conio.h and windows.h are built-in
else()
    # POSIX: nothing extra beyond standard C++ stdlib
endif()

message(STATUS "Configuring Snake Game — C++17")
message(STATUS "Sources: ${SOURCES}")
