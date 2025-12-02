# Implementation Plan

- [ ] 1. Implement Storage Manager for high score persistence
  - Create StorageManager object with loadHighScore, saveHighScore, and getHighScore methods
  - Add safe localStorage access with error handling for disabled/corrupted storage
  - Initialize high score from localStorage on game start (default to 0 if not found)
  - Add high score UI element to index.html and style it to match existing UI
  - Update score comparison logic to save new high scores immediately
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 1.1 Write property test for high score initialization
  - **Property 1: High score initialization from storage**
  - **Validates: Requirements 1.1, 1.5**

- [ ] 1.2 Write property test for high score persistence
  - **Property 2: High score persistence on new record**
  - **Validates: Requirements 1.3**

- [ ] 2. Create particle system foundation
  - Create ParticleSystem object with particles array and core methods
  - Implement particle data structure with position, velocity, life, color, size, type, rotation
  - Add particle update method that decrements life and applies physics (gravity, velocity)
  - Add particle render method that draws particles with camera offset and opacity based on life
  - Implement particle cleanup to remove particles with life <= 0
  - Integrate particle system into game loop (update and render calls)
  - _Requirements: 2.3, 2.4, 3.4, 3.5, 4.4, 5.3, 5.5_

- [ ] 2.1 Write property test for particle lifecycle
  - **Property 5: Particle lifecycle and cleanup**
  - **Validates: Requirements 2.3, 2.4**

- [ ] 3. Implement trail particle effects
  - Add createTrailParticle method that spawns particles behind Kiro's position
  - Generate trail particles in updatePlayer when velocityX is non-zero and gameState is 'playing'
  - Implement reduced frequency for airborne trail particles (every 3-4 frames vs every 1-2 frames)
  - Use purple color (#790ECB) with 4-8px size and 20-30 frame lifetime
  - Prevent trail generation when game is paused or in game over state
  - _Requirements: 2.1, 2.2, 2.5_

- [ ] 3.1 Write property test for trail generation during movement
  - **Property 3: Trail particle generation during movement**
  - **Validates: Requirements 2.1**

- [ ] 3.2 Write property test for reduced airborne trail frequency
  - **Property 4: Reduced trail frequency when airborne**
  - **Validates: Requirements 2.2**

- [ ] 3.3 Write property test for no particles in non-playing states
  - **Property 6: No particles in non-playing states**
  - **Validates: Requirements 2.5**

- [ ] 4. Implement explosion and sparkle effects
  - Add createExplosion method that spawns 8-12 particles in varied directions from origin point
  - Trigger explosions in checkEnemyCollision when player hits enemy or defeats enemy
  - Use orange/red colors (#FF4444, #FF8800) with 3-6px size and 30-40 frame lifetime
  - Add createSparkle method that spawns twinkling particles with rotation animation
  - Generate sparkles when player is within 50px of platforms (proximity check)
  - Generate continuous sparkles when player.powered is true
  - Use gold/white colors (#FFD700, #FFFFFF) with 2-4px size and 15-25 frame lifetime
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 4.1, 4.3, 4.5_

- [ ] 4.1 Write property test for explosion on collision
  - **Property 7: Explosion on collision events**
  - **Validates: Requirements 3.1, 3.2**

- [ ] 4.2 Write property test for explosion directionality
  - **Property 8: Explosion particle directionality**
  - **Validates: Requirements 3.3**

- [ ] 4.3 Write property test for explosion physics
  - **Property 9: Explosion particle physics**
  - **Validates: Requirements 3.4**

- [ ] 4.4 Write property test for sparkle proximity generation
  - **Property 10: Sparkle generation near obstacles**
  - **Validates: Requirements 4.1**

- [ ] 4.5 Write property test for sparkle rotation
  - **Property 11: Sparkle rotation animation**
  - **Validates: Requirements 4.3**

- [ ] 4.6 Write property test for powered sparkles
  - **Property 12: Continuous sparkles when powered**
  - **Validates: Requirements 4.5**

- [ ] 5. Implement confetti celebration effect
  - Add createConfetti method that spawns 30-50 particles across canvas width
  - Trigger confetti when current score exceeds high score in score update logic
  - Use rainbow colors (red, orange, yellow, green, blue, purple) with random selection
  - Implement confetti as 4x8px rectangles with rotation and horizontal drift
  - Apply gravity (velocityY increases) and random horizontal velocity (-2 to 2)
  - Set lifetime to 120-180 frames and remove when y > canvas.height + 100
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 5.1 Write property test for confetti on new high score
  - **Property 13: Confetti on new high score**
  - **Validates: Requirements 5.1**

- [ ] 5.2 Write property test for confetti variety
  - **Property 14: Confetti variety**
  - **Validates: Requirements 5.2**

- [ ] 5.3 Write property test for confetti physics
  - **Property 15: Confetti physics**
  - **Validates: Requirements 5.3, 5.4**

- [ ] 5.4 Write property test for confetti cleanup
  - **Property 16: Confetti spatial cleanup**
  - **Validates: Requirements 5.5**
