# Project Structure

## Root Files
- `index.html` - Main HTML entry point with canvas element and UI overlays
- `game.js` - Complete game logic including physics, rendering, collision detection, and game state management
- `style.css` - Styling for game container, canvas, UI elements, and game over/win screens
- `Player.cs` - Empty C# file (not used in current implementation)

## Assets
- `kiro-logo.png` - Player character sprite
- `enemies.png` - Enemy sprite sheet (4 enemy types, 32x32 each)

## Configuration Directory
- `.kiro/steering/` - AI assistant steering rules and context
  - `App-building-rules.md` - Workshop guidelines and development philosophy
  - `game-style-guide.md` - Visual design and color scheme guidelines
  - `user-context.md` - Game preferences and mechanics documentation

## Code Organization (game.js)

### Global State
- Game constants (physics values)
- Game state variables (score, lives, camera position)
- Player object with position, velocity, power-up states
- Level data arrays (platforms, coins, enemies, clouds, etc.)

### Core Functions
- `initLevel()` - Initialize all level objects and entities
- `updatePlayer()` - Handle player movement, physics, and collisions
- `updateEnemies()` - Enemy AI and movement
- `updateCamera()` - Smooth camera following
- `checkCollision()` - AABB collision detection
- `checkCoinCollection()` - Coin pickup logic
- `checkEnemyCollision()` - Player-enemy interaction
- `checkPowerStarCollection()` - Star power-up collection
- `checkQuestionBlocks()` - Question block hit detection
- `updateMushrooms()` - Mushroom power-up physics
- `draw()` - Main rendering function for all game objects
- `updateUI()` - Update score and lives display
- `restartGame()` - Reset game state

### Animation States
- `updateDeathAnimation()` - Player death sequence
- `updateStarAnimation()` - Star collection animation
- `updateWinAnimation()` - Victory sequence

## Design Patterns
- Single responsibility: Each update/check function handles one aspect
- State machine: Game state controls which update functions run
- Object pooling: Arrays of game entities updated each frame
- Immediate mode rendering: Full redraw each frame
