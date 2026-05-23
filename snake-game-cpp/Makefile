CXX      = g++
CXXFLAGS = -std=c++17 -Wall -Wextra -Wpedantic -O2
INCLUDE  = -Iinclude
TARGET   = snake
SRCDIR   = src
SRCS     = $(SRCDIR)/main.cpp \
           $(SRCDIR)/Snake.cpp \
           $(SRCDIR)/Food.cpp  \
           $(SRCDIR)/Board.cpp \
           $(SRCDIR)/Game.cpp
OBJS     = $(SRCS:.cpp=.o)

# ---- Default target: build the executable --------------------
all: $(TARGET)

$(TARGET): $(OBJS)
	$(CXX) $(CXXFLAGS) $(INCLUDE) -o $@ $^

# ---- Pattern rule: compile each .cpp to .o ------------------
$(SRCDIR)/%.o: $(SRCDIR)/%.cpp
	$(CXX) $(CXXFLAGS) $(INCLUDE) -c $< -o $@

# ---- Clean ---------------------------------------------------
clean:
	del /Q $(SRCDIR)\*.o $(TARGET).exe 2>nul || \
	rm -f $(SRCDIR)/*.o $(TARGET)

.PHONY: all clean
