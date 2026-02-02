# 🌊 Sea of Stories

**Concept**
You are a mercenary, traveling through space and taking odd jobs from story worlds to make a living. Those running these story worlds aren't happy with how things are going but can't be heavy handed in changing things directly. That's where you come in. You drop into stories in progress and get paid for one attempt each to interfere with characters and plot

**Sea of Stories** is a modular, web-based "Choose Your Own Adventure" (CYOA) engine built with vanilla JavaScript. It features a unique "Run Mode" where players navigate through multiple distinct stories, accumulating scores and managing resources while trying to survive.

## ✨ Features

- **📖 Multi-Story Architecture**: Supports multiple independent stories (modules) loaded into a single game engine.
- **🏃 Run Mode**: 
  - Play through stories in a single "Run".
  - **Cumulative Scoring**: Your score carries over between stories.
  - **Permadeath**: Dying in any story ends the run.
- **🎒 State Tracking**:
  - **Inventory System**: Collect items (like keys 🔑) that persist across the run.
  - **Flag System**: Decisions have consequences! Choices can set flags that alter future options.
  - **Conditional Choices**: Paths lock or unlock based on your inventory and past decisions (even across stories). The order you choose to play stories in during a run matters!
- **💾 Save & Resume**: Auto-saves your progress (scene, score, inventory) locally. Resume your run anytime.
- **🏆 Progression**:
  - **High Score**: Tracks your best run performance. Explore the best ways to clear each story and the best order to clear them in. Aim for the highest score possible!
  - **Endings Gallery**: Unlock and view discovered endings, grouped by story.
- **🎨 Glassmorphism UI**: A modern, responsive interface built with clean CSS variables and backdrop filters.

## 🛠️ Tech Stack

- **Core**: HTML5, CSS3, Vanilla JavaScript (ES6+).
- **Storage**: `localStorage` used for saves, high scores, and persistent gallery unlocks.
- **Zero Dependencies**: Retains a lightweight footprint with no external libraries or build steps required.
- **Clean and Readable**: The code is easy to read and understand, with clear variable names, comments, structure, and documentation.

## 🚀 Getting Started

1.  Clone the repository.
2.  Open `index.html` in any modern web browser.
3.  Click **"Select Story"** to begin a new run, or **"Resume Run"** if you have a save game.

## 🧩 Project Structure

- **`engine.js`**: The core game logic (Run state, Save/Load, Choice processing).
- **`story-data.js`**: The content definition (Stories, Scenes, Items, Endings) in JSON format.
- **`main.js`**: Initialization and event handling.
- **`style.css`**: All visual styling, animations, and responsive design.

## 🔮 Future Roadmap

- [ ] Audio/Sound Effects engine.
- [ ] Transition animations between scenes.
- [ ] Mobile-optimized touch controls.
- [ ] Store scores online, compete with others to be the best runner on the Sea of Stories!