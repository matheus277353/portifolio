# 🖥️ Personal Portfolio Website

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> Premium dark mode personal portfolio website for Matheus Oliveira da Silva. Showcases projects, core CS skills, and provides an interactive contact form.

## 🚀 Live Demo
You can view the live site hosted on GitHub Pages:
👉 **[https://matheus277353.github.io/portfolio-website](https://matheus277353.github.io/portfolio-website)**

---

## ✨ Features

- **Premium Dark Aesthetics**: Glassmorphism cards, glowing borders, custom cursors, and harmonious neon-themed color palette.
- **Interactive Canvas Background**: Mouse-interactive dynamic particle node system in the hero section representing a connected Graph structure.
- **Smooth Animations**: Tailored Scroll-Reveal animations (custom built, light weight, no external libraries) and typing indicators.
- **Dynamic Skill Bars**: Animated visual meters illustrating level of familiarity with programming languages and CS core fundamentals.
- **Responsive Layout**: Designed for mobile, tablet, and desktop screens with a slide-out navigation menu for mobile devices.
- **Interactive Forms**: Simulated client-side validated contact form with custom animation cues.

---

## 🏗️ Project Structure

```
portfolio-website/
│
├── index.html        # Main markup structure with semantic HTML5 elements
├── css/
│   └── style.css     # Premium styling stylesheet, color palette, custom resets
├── js/
│   ├── main.js       # Animations, loaders, custom cursor, mobile menu controls
│   └── particles.js  # Canvas node graph physics simulation script
└── assets/           # Media, pictures, icons or PDFs (Resume)
```

---

## ⚡ Setup & Run

No build step or dependencies required! You can open the project directly in your browser:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/matheus277353/portfolio-website.git
   ```
2. **Launch locally**:
   - Double-click the `index.html` file inside the directory.
   - Alternatively, serve it locally with Live Server on VS Code or python:
     ```bash
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000`.

---

## 🧠 Concepts Implemented

- **Modern DOM API & Events**: Clean, modular event-driven vanilla JS coding.
- **HTML5 Semantic Structure**: Proper headings structure, structural landmarks (`<nav>`, `<header>`, `<section>`, `<footer>`), maximizing accessibility.
- **Canvas Rendering Context**: Heavy optimization in `requestAnimationFrame` and node calculations for physics particles rendering.
- **Intersection Observer API**: Highly efficient element detection for scrolling effects without polling `window.scrollY`.
- **CSS Variable Tokens**: Design token based configuration allowing extremely easy custom theme transitions.

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
