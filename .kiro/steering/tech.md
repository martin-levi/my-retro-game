# Technology Stack

## Core Technologies
- **HTML5**: Structure and canvas element for game rendering
- **CSS3**: Styling and UI overlays
- **JavaScript (ES5/ES6)**: Game logic and mechanics
- **jQuery 3.6.0**: DOM manipulation and event handling (loaded via CDN)
- **HTML5 Canvas API**: 2D rendering for all game graphics

## Build System
No build system required - this is a vanilla web application that runs directly in the browser.

## Running the Game
1. Open `index.html` in a modern web browser
2. No compilation or build step needed
3. For development, use a local web server to avoid CORS issues with image loading:
   ```bash
   python -m http.server 8000
   # or
   npx serve
   ```

## Game Architecture
- Single-file game logic (`game.js`) with jQuery document ready wrapper
- Canvas-based rendering at 60 FPS using requestAnimationFrame
- Event-driven input handling via jQuery keydown/keyup events
- State machine for game states: playing, dying, gameOver, won, starAnimation, winAnimation

## Assets
- `kiro-logo.png`: Player sprite (32x32 or 50x60 when powered up)
- `enemies.png`: Enemy sprite sheet (32x32 sprites in horizontal row, 4 types)
- Fallback rendering if images fail to load

## Key Constants
- Gravity: 0.5
- Jump Power: 12
- Move Speed: 5
- Friction: 0.8
- Canvas Size: 1280x720
