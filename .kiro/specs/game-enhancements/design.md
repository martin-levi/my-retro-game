# Design Document: Game Enhancements

## Overview

This design document outlines the implementation of persistent score tracking and visual particle effects for Super Kiro World. The enhancements will add local storage-based high score persistence and a comprehensive particle system for trail effects, explosions, sparkles, and confetti celebrations.

## Architecture

The enhancements will integrate into the existing game architecture with minimal disruption:

1. **Storage Layer**: A new module for managing localStorage operations for high scores
2. **Particle System**: A new rendering subsystem that manages particle lifecycle and animation
3. **Integration Points**: Hook into existing game events (movement, collisions, score updates)

### System Components

```
Game Loop
├── Storage Manager (new)
│   ├── Load high score on init
│   └── Save high score on update
├── Particle System (new)
│   ├── Trail particles
│   ├── Explosion particles
│   ├── Sparkle particles
│   └── Confetti particles
└── Existing Game Systems
    ├── Player update
    ├── Enemy update
    ├── Collision detection
    └── Rendering
```

## Components and Interfaces

### Storage Manager

**Purpose**: Handle all localStorage operations for game data persistence

**Interface**:
```javascript
const StorageManager = {
    loadHighScore: () => number,
    saveHighScore: (score: number) => void,
    getHighScore: () => number
}
```

**Implementation Details**:
- Use `localStorage.getItem('kiroHighScore')` for retrieval
- Use `localStorage.setItem('kiroHighScore', value)` for persistence
- Handle missing/corrupted data gracefully with default value of 0
- Parse stored strings to numbers safely

### Particle System

**Purpose**: Manage creation, animation, and rendering of all particle effects

**Data Structure**:
```javascript
{
    particles: [
        {
            x: number,
            y: number,
            velocityX: number,
            velocityY: number,
            life: number,        // frames remaining
            maxLife: number,     // initial life for fade calculations
            color: string,
            size: number,
            type: 'trail' | 'explosion' | 'sparkle' | 'confetti',
            rotation: number,    // for confetti
            rotationSpeed: number // for confetti
        }
    ]
}
```

**Interface**:
```javascript
const ParticleSystem = {
    particles: [],
    
    // Creation methods
    createTrailParticle: (x, y) => void,
    createExplosion: (x, y, count) => void,
    createSparkle: (x, y) => void,
    createConfetti: (x, y, count) => void,
    
    // Update and render
    update: () => void,
    render: (ctx, camera) => void
}
```

### UI Updates

**High Score Display**:
- Add new UI element in index.html: `<div id="highScore">High Score: 0</div>`
- Update CSS styling to match existing UI elements
- Update display function to show both current score and high score

## Data Models

### Particle Object
```javascript
{
    x: number,              // World position X
    y: number,              // World position Y
    velocityX: number,      // Horizontal velocity
    velocityY: number,      // Vertical velocity
    life: number,           // Remaining frames
    maxLife: number,        // Initial life value
    color: string,          // CSS color
    size: number,           // Particle radius/size
    type: string,           // Particle type identifier
    rotation: number,       // Current rotation (radians)
    rotationSpeed: number   // Rotation delta per frame
}
```

### Storage Data Model
```javascript
{
    highScore: number       // Stored in localStorage as string
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Acceptance Criteria Testing Prework

1.1 WHEN the Game System starts THEN the Game System SHALL load the high score from Local Storage and display it on the game interface
Thoughts: This is about a specific event - game initialization. We can test that when the game initializes, the displayed high score matches what's in localStorage. This applies to all possible localStorage states.
Testable: yes - property

1.2 WHEN the Player completes a game session THEN the Game System SHALL compare the Current Score to the High Score
Thoughts: This is about the behavior at game end. We can test that the comparison happens by checking if the high score updates correctly when it should. This is covered by 1.3 and 1.4.
Testable: no (covered by other properties)

1.3 WHEN the Current Score exceeds the High Score THEN the Game System SHALL update the High Score in Local Storage
Thoughts: This is a rule that should apply to all scores. We can generate random scores and verify that when current > high, the high score gets updated.
Testable: yes - property

1.4 WHEN the Current Score exceeds the High Score THEN the Game System SHALL persist the new High Score immediately
Thoughts: This is the same as 1.3 - updating and persisting are the same operation in localStorage.
Testable: no (redundant with 1.3)

1.5 WHEN Local Storage contains no previous High Score THEN the Game System SHALL initialize the High Score to zero
Thoughts: This is testing a specific edge case - empty localStorage. This is an important edge case.
Testable: edge case

2.1 WHEN Kiro moves horizontally THEN the Particle System SHALL generate Trail Particles behind Kiro's position
Thoughts: This is about all horizontal movement. We can test that moving Kiro horizontally results in trail particles being created.
Testable: yes - property

2.2 WHEN Kiro is airborne THEN the Particle System SHALL generate Trail Particles with reduced frequency
Thoughts: This is about the relationship between airborne state and particle frequency. We can test that airborne generates fewer particles than grounded movement.
Testable: yes - property

2.3 WHEN Trail Particles are created THEN the Particle System SHALL animate them with fading opacity over time
Thoughts: This is about all trail particles. We can test that particle opacity decreases over time.
Testable: yes - property

2.4 WHEN Trail Particles reach zero opacity THEN the Particle System SHALL remove them from the rendering queue
Thoughts: This is about particle cleanup. We can test that particles with life <= 0 are removed from the array.
Testable: yes - property

2.5 WHILE the game is paused or in game over state THEN the Particle System SHALL not generate new Trail Particles
Thoughts: This is about state-dependent behavior. We can test that in non-playing states, no new trail particles are created.
Testable: yes - property

3.1 WHEN Kiro collides with an enemy while not invincible THEN the Particle System SHALL generate an Explosion Effect at the collision point
Thoughts: This is about all enemy collisions. We can test that collision events trigger explosion creation.
Testable: yes - property

3.2 WHEN Kiro defeats an enemy THEN the Particle System SHALL generate an Explosion Effect at the enemy's position
Thoughts: This is about enemy defeat events. We can test that defeating an enemy creates an explosion.
Testable: yes - property

3.3 WHEN an Explosion Effect is created THEN the Particle System SHALL emit particles in multiple directions from the origin point
Thoughts: This is about all explosions. We can test that explosion particles have varied velocity directions.
Testable: yes - property

3.4 WHEN Explosion Effect particles are created THEN the Particle System SHALL animate them with outward velocity and gravity
Thoughts: This is about explosion particle physics. We can test that particles have initial outward velocity and gravity is applied.
Testable: yes - property

3.5 WHEN Explosion Effect particles complete their animation THEN the Particle System SHALL remove them from the rendering queue
Thoughts: This is the same cleanup logic as trail particles - redundant.
Testable: no (redundant with 2.4)

4.1 WHEN Kiro passes within proximity of an obstacle THEN the Particle System SHALL generate Sparkle Effects at Kiro's position
Thoughts: This is about proximity detection. We can test that being near obstacles triggers sparkles.
Testable: yes - property

4.2 WHEN Sparkle Effects are created THEN the Particle System SHALL render them with bright colors and twinkling animation
Thoughts: This is about visual appearance - not easily testable as a property.
Testable: no

4.3 WHEN Sparkle Effects are active THEN the Particle System SHALL animate them with random rotation and scale changes
Thoughts: This is about sparkle animation behavior. We can test that sparkles have changing rotation values.
Testable: yes - property

4.4 WHEN Sparkle Effects complete their animation cycle THEN the Particle System SHALL remove them from the rendering queue
Thoughts: Same cleanup logic - redundant.
Testable: no (redundant with 2.4)

4.5 WHILE Kiro is invincible from a star power-up THEN the Particle System SHALL generate continuous Sparkle Effects
Thoughts: This is about state-dependent particle generation. We can test that powered state generates sparkles continuously.
Testable: yes - property

5.1 WHEN the Current Score exceeds the High Score THEN the Particle System SHALL trigger a Confetti Effect across the game canvas
Thoughts: This is about the high score event. We can test that exceeding high score triggers confetti.
Testable: yes - property

5.2 WHEN a Confetti Effect is triggered THEN the Particle System SHALL generate multiple confetti particles with random colors
Thoughts: This is about confetti creation. We can test that confetti events create multiple particles with varied colors.
Testable: yes - property

5.3 WHEN Confetti particles are created THEN the Particle System SHALL animate them falling with gravity and rotation
Thoughts: This is about confetti physics. We can test that confetti has downward velocity and rotation.
Testable: yes - property

5.4 WHEN Confetti particles are created THEN the Particle System SHALL apply random horizontal drift to simulate wind
Thoughts: This is about confetti having horizontal velocity variation. We can test that confetti particles have non-zero horizontal velocity.
Testable: yes - property

5.5 WHEN Confetti particles fall below the visible canvas area THEN the Particle System SHALL remove them from the rendering queue
Thoughts: This is about spatial cleanup. We can test that particles below canvas bounds are removed.
Testable: yes - property

### Property Reflection

After reviewing all testable properties, the following redundancies were identified:

**Redundant Properties**:
- 1.4 is redundant with 1.3 (updating localStorage is the same as persisting)
- 3.5 is redundant with 2.4 (same particle cleanup logic)
- 4.4 is redundant with 2.4 (same particle cleanup logic)

**Combined Properties**:
- 3.1 and 3.2 can be combined into a single property about collision-triggered explosions
- 2.3 and 2.4 can be combined into a property about particle lifecycle

These redundancies will be eliminated in the final property list below.

### Final Correctness Properties

Property 1: High score initialization from storage
*For any* localStorage state, when the game initializes, the displayed high score should equal the value stored in localStorage (or 0 if no value exists)
**Validates: Requirements 1.1, 1.5**

Property 2: High score persistence on new record
*For any* game session where the final score exceeds the current high score, the high score in localStorage should be updated to match the final score
**Validates: Requirements 1.3**

Property 3: Trail particle generation during movement
*For any* frame where Kiro has non-zero horizontal velocity and game state is 'playing', trail particles should be created behind Kiro's position
**Validates: Requirements 2.1**

Property 4: Reduced trail frequency when airborne
*For any* sequence of frames, the number of trail particles generated while airborne should be less than the number generated while grounded for equivalent movement distance
**Validates: Requirements 2.2**

Property 5: Particle lifecycle and cleanup
*For any* particle, its opacity should decrease over time proportional to (life / maxLife), and particles with life <= 0 should be removed from the particles array
**Validates: Requirements 2.3, 2.4**

Property 6: No particles in non-playing states
*For any* frame where gameState is not 'playing', no new trail particles should be added to the particles array
**Validates: Requirements 2.5**

Property 7: Explosion on collision events
*For any* collision event (enemy hit or enemy defeat), an explosion effect should be created at the collision point with multiple particles
**Validates: Requirements 3.1, 3.2**

Property 8: Explosion particle directionality
*For any* explosion, the created particles should have velocity vectors pointing in varied directions from the origin
**Validates: Requirements 3.3**

Property 9: Explosion particle physics
*For any* explosion particle, it should have initial outward velocity and its velocityY should increase over time (gravity effect)
**Validates: Requirements 3.4**

Property 10: Sparkle generation near obstacles
*For any* frame where Kiro is within proximity threshold of a platform or obstacle, sparkle particles should be generated
**Validates: Requirements 4.1**

Property 11: Sparkle rotation animation
*For any* sparkle particle, its rotation value should change between frames
**Validates: Requirements 4.3**

Property 12: Continuous sparkles when powered
*For any* frame where player.powered is true, sparkle particles should be generated at Kiro's position
**Validates: Requirements 4.5**

Property 13: Confetti on new high score
*For any* score update where the new score exceeds the previous high score, confetti particles should be created
**Validates: Requirements 5.1**

Property 14: Confetti variety
*For any* confetti creation event, multiple particles should be created with at least 3 different colors represented
**Validates: Requirements 5.2**

Property 15: Confetti physics
*For any* confetti particle, it should have positive velocityY (falling), non-zero rotation, and non-zero horizontal drift
**Validates: Requirements 5.3, 5.4**

Property 16: Confetti spatial cleanup
*For any* confetti particle with y position greater than canvas height + 100, it should be removed from the particles array
**Validates: Requirements 5.5**

## Error Handling

### localStorage Errors
- **Quota Exceeded**: Gracefully handle storage quota errors by continuing without persistence
- **Disabled Storage**: Detect when localStorage is unavailable and default to in-memory high score
- **Corrupted Data**: Parse stored values safely with try-catch, defaulting to 0 on error

### Particle System Errors
- **Memory Management**: Limit maximum particle count to prevent performance degradation (cap at 500 particles)
- **Invalid Particle Data**: Validate particle properties before rendering to prevent canvas errors
- **Performance**: Skip particle updates if frame rate drops below threshold

## Testing Strategy

### Unit Testing

**Storage Manager Tests**:
- Test loading high score from empty localStorage
- Test loading high score with valid stored value
- Test loading high score with corrupted data
- Test saving high score updates localStorage correctly
- Test handling of localStorage being disabled

**Particle System Tests**:
- Test particle creation methods add particles to array
- Test particle update reduces life counter
- Test particle cleanup removes dead particles
- Test explosion creates particles with varied velocities
- Test confetti has rotation and gravity

### Property-Based Testing

We will use **fast-check** (JavaScript property-based testing library) for property-based tests.

Each property-based test will:
- Run a minimum of 100 iterations
- Generate random but valid game states
- Verify the correctness property holds for all generated inputs
- Be tagged with the property number from this design document

**Test Configuration**:
```javascript
fc.assert(
    fc.property(/* generators */, (/* inputs */) => {
        // Test implementation
    }),
    { numRuns: 100 }
);
```

**Example Property Test Structure**:
```javascript
// Feature: game-enhancements, Property 2: High score persistence on new record
test('Property 2: High score persistence', () => {
    fc.assert(
        fc.property(
            fc.integer({ min: 0, max: 10000 }), // current high score
            fc.integer({ min: 0, max: 10000 }), // final score
            (highScore, finalScore) => {
                // Setup
                localStorage.setItem('kiroHighScore', highScore.toString());
                
                // Simulate game end with finalScore
                if (finalScore > highScore) {
                    StorageManager.saveHighScore(finalScore);
                }
                
                // Verify
                const stored = parseInt(localStorage.getItem('kiroHighScore'));
                return stored === Math.max(highScore, finalScore);
            }
        ),
        { numRuns: 100 }
    );
});
```

### Integration Testing

- Test complete game flow with particle effects enabled
- Test high score persistence across page reloads
- Test particle rendering performance with many active particles
- Test interaction between multiple particle types simultaneously

### Visual Testing

- Manual verification of particle appearance and animation
- Verify confetti colors are visually distinct
- Verify trail particles follow Kiro smoothly
- Verify explosion effects feel impactful

## Implementation Notes

### Performance Considerations

1. **Particle Pooling**: Consider object pooling for particles to reduce garbage collection
2. **Batch Rendering**: Render particles of the same type in batches to reduce draw calls
3. **Culling**: Don't update/render particles outside camera view
4. **Throttling**: Limit trail particle generation rate to prevent particle explosion

### Visual Design

**Colors**:
- Trail particles: Purple (#790ECB) with fade
- Explosion particles: Orange/red gradient (#FF4444, #FF8800)
- Sparkle particles: Gold/white (#FFD700, #FFFFFF)
- Confetti particles: Rainbow colors (red, orange, yellow, green, blue, purple)

**Sizes**:
- Trail: 4-8px radius
- Explosion: 3-6px radius
- Sparkle: 2-4px radius with glow
- Confetti: 4x8px rectangles

**Lifetimes**:
- Trail: 20-30 frames
- Explosion: 30-40 frames
- Sparkle: 15-25 frames
- Confetti: 120-180 frames

### Integration Points

1. **Game Initialization**: Load high score, initialize particle system
2. **Player Update**: Generate trail particles based on movement
3. **Collision Detection**: Trigger explosions on enemy collisions
4. **Score Update**: Check for new high score, trigger confetti
5. **Draw Function**: Render all active particles with camera offset
6. **Game Loop**: Update particle system each frame

## Future Enhancements

- Sound effects for particle events
- Particle trails for coins and power-ups
- Screen shake on explosions
- Particle emitters for environmental effects
- Customizable particle colors/styles
- Particle physics improvements (wind, bounce)
