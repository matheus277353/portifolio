# 📊 Data Structures & Algorithms Visualizer

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> An interactive educational tool demonstrating how sorting algorithms and fundamental data structures behave under the hood with step-by-step visual animations.

## 🚀 Live Demo
Test the interactive tool in your browser:
👉 **[https://matheus277353.github.io/data-structures-visualizer](https://matheus277353.github.io/data-structures-visualizer)**

---

## ✨ Features

- **5 Sorting Algorithms Animated**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort.
- **Dynamic Array Generation**: Generate randomized array configurations with size scaling options.
- **3 Fundamental Data Structures Visualized**:
  - **Stack (Pilha)**: Vertical visual container showing LIFO entering (Push) and exiting (Pop) transitions.
  - **Queue (Fila)**: Horizontal slider portraying FIFO queue movements (Enqueue, Dequeue).
  - **Binary Search Tree (BST)**: Responsive graphical SVG layout charting real-time nodes coordinates, inserts, and animated node traversal searches.
- **Big-O Chart Indicators**: Live metadata card details showcasing Best, Average, Worst Time and Auxiliary Space complexities.
- **Speed Slider Controls**: Fast animations speeds ranging dynamically between `5ms` and `1000ms` per tick/step.

---

## 🧮 Complexity Reference Card

| Algorithm / Structure | Best Case | Average Case | Worst Case | Auxiliary Space |
| :--- | :---: | :---: | :---: | :---: |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ |
| **Stack / Queue** | $O(1)$ | $O(1)$ | $O(1)$ | $O(n)$ |
| **Binary Search Tree** | $O(\log n)$ | $O(\log n)$ | $O(n)$ | $O(n)$ |

---

## 📦 How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/matheus277353/data-structures-visualizer.git
   ```
2. Double-click `index.html` to open directly in any modern browser. No local servers, bundlers, or packages needed.

---

## 🧠 Technical Highlights & Concepts

- **State-Tracking Mechanism (Snapshots)**: Algorithms do not manipulate the DOM directly. Instead, they run fully in memory, capture sequential array states, and pass this "timeline" of snapshots to an asynchronous rendering engine.
- **SVG Math Coordinates (BST rendering)**: Calculating hierarchical coordinates $(x, y)$ of child nodes recursively:
  $$x_{\text{child}} = x_{\text{parent}} \pm \text{spacing}$$
  $$y_{\text{child}} = y_{\text{parent}} + \text{depthSpacing}$$
- **Intersection and DOM Performance**: Modulating transitions with asynchronous CSS keyframes avoiding main-thread lags during rapid animations.

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
