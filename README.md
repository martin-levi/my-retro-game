# 🎮 Super Kiro World

A browser-based Super Mario-style platformer game featuring the Kiro mascot, built with HTML5 Canvas, JavaScript, and jQuery.

![Super Kiro World](kiro-logo.png)

## 🌟 Features

### Current Features
- **Classic Platformer Mechanics**: Jump, run, and navigate through challenging levels
- **Physics System**: Realistic gravity, friction, and collision detection
- **Power-ups**: 
  - 🍄 Mushrooms to grow bigger and stronger
  - ⭐ Power stars for temporary invincibility
- **Enemy AI**: Smart enemies with patrol patterns and defeat mechanics
- **Lives System**: Start with 3 lives, earn more by collecting coins
- **Score Tracking**: Earn points by collecting coins and defeating enemies
- **Question Blocks**: Hit blocks from below to reveal hidden items
- **Smooth Camera**: Follow-cam that keeps Kiro in view
- **Victory Condition**: Reach the castle at the end to win!

### Upcoming Features (Spec Ready)
- 💾 **High Score Persistence**: Save and track your best scores
- ✨ **Visual Effects**:
  - Trail particles behind Kiro
  - Explosion effects on collisions
  - Sparkles when passing obstacles
  - Confetti celebration on new high scores

## 🎯 How to Play

### Controls
- **Arrow Keys** or **A/D**: Move left/right
- **Spacebar**: Jump
- **Spacebar** (on Game Over/Win): Restart game

### Gameplay
1. Navigate through platforms and avoid falling
2. Collect golden coins to increase your score
3. Jump on enemies to defeat them (or use star power!)
4. Hit question blocks from below to get power-ups
5. Reach the castle at the end to win

### Scoring
- 🪙 Coins: 1 point each
- 👾 Defeated enemies: 10 points each
- 🍄 Mushroom power-up: 50 points
- 💯 Bonus life every 100 coins collected

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No build tools or dependencies required!

### Running the Game

#### Option 1: Direct File Open
Simply open `index.html` in your web browser.

#### Option 2: Local Web Server (Recommended)
For best results with image loading, use a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## 🛠️ Technology Stack

- **HTML5**: Structure and canvas element
- **CSS3**: Styling and UI overlays
- **JavaScript (ES6)**: Game logic and mechanics
- **jQuery 3.6.0**: DOM manipulation and event handling
- **HTML5 Canvas API**: 2D rendering

## 📁 Project Structure

```
my-retro-game/
├── index.html          # Main HTML entry point
├── game.js             # Complete game logic
├── style.css           # Game styling
├── kiro-logo.png       # Player sprite
├── enemies.png         # Enemy sprite sheet
├── README.md           # This file
└── .kiro/              # Kiro IDE configuration
    ├── specs/          # Feature specifications
    │   └── game-enhancements/
    │       ├── requirements.md
    │       ├── design.md
    │       └── tasks.md
    └── steering/       # Development guidelines
```

## 🎨 Visual Design

The game uses the official Kiro brand colors:
- **Primary Purple**: `#790ECB` - Platforms and UI elements
- **Dark Background**: `#1a1a2e` - Game canvas background
- **Gold**: `#FFD700` - Coins and stars

## 🎯 Game Constants

- **Gravity**: 0.5
- **Jump Power**: 12
- **Move Speed**: 5
- **Friction**: 0.8
- **Canvas Size**: 1280x720

## 🔧 Development

### Game Architecture
- **State Machine**: Manages game states (playing, dying, gameOver, won, animations)
- **Entity System**: Platforms, coins, enemies, power-ups
- **Collision Detection**: AABB (Axis-Aligned Bounding Box)
- **Rendering**: Immediate mode at 60 FPS using requestAnimationFrame

### Adding New Features
This project uses spec-driven development. Check `.kiro/specs/` for planned features with:
- Requirements documents (user stories and acceptance criteria)
- Design documents (architecture and implementation details)
- Task lists (step-by-step implementation plans)

## 🤝 Contributing

This game was created as part of an AWS Re:Invent workshop. Feel free to:
- Fork the repository
- Add new features
- Improve existing mechanics
- Create new levels
- Submit pull requests

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Built with Kiro IDE at AWS Re:Invent
- Inspired by classic Super Mario Bros gameplay
- Kiro mascot and branding by the Kiro team

## 🐛 Known Issues

- None currently! The game is stable and playable.

## 🎮 Future Roadmap

- [ ] High score persistence with localStorage
- [ ] Particle effects system
- [ ] Sound effects and background music
- [ ] Multiple levels
- [ ] Mobile touch controls
- [ ] Leaderboard system
- [ ] Custom level editor

---

**Made with 💜 by Martin Levi**

*Play, enjoy, and keep jumping!* 🎮✨
