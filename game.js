$(document).ready(function() {
    const canvas = $('#gameCanvas')[0];
    const ctx = canvas.getContext('2d');
    
    // Game constants
    const GRAVITY = 0.5;
    const JUMP_POWER = 12;
    const MOVE_SPEED = 5;
    const FRICTION = 0.8;
    
    // Game state
    let gameState = 'playing'; // 'playing', 'gameOver', 'won', 'dying', 'starAnimation', 'winAnimation'
    let score = 0;
    let lives = 3;
    let camera = { x: 0, y: 0 };
    let deathAnimationTimer = 0;
    
    // Player
    let player = {
        x: 100,
        y: 300,
        width: 32,  // Start even smaller
        height: 32,
        velocityX: 0,
        velocityY: 0,
        onGround: false,
        invincible: false,
        invincibleTimer: 0,
        powered: false,
        powerTimer: 0,
        facingRight: true,
        isBig: false,
        sprite: new Image()
    };
    
    // Load Kiro sprite (if available)
    player.sprite.src = 'kiro-logo.png';
    player.sprite.onerror = function() {
        console.log('kiro-logo.png not found, using fallback sprite');
    };
    
    // Load enemy sprites
    let enemySprite = new Image();
    enemySprite.src = 'enemies.png';
    enemySprite.onerror = function() {
        console.log('enemies.png not found, using fallback sprites');
    };
    
    // Keyboard state
    let keys = {};
    
    // Level data
    let platforms = [];
    let coins = [];
    let enemies = [];
    let goal = { x: 0, y: 0, width: 80, height: 120 };
    let powerStar = null;
    let clouds = [];
    let questionBlocks = [];
    let mushrooms = [];
    
    // Initialize level
    function initLevel() {
        platforms = [
            // Ground platforms (first one longer)
            { x: 0, y: 600, width: 800, height: 20 },
            { x: 900, y: 600, width: 400, height: 20 },
            { x: 1400, y: 600, width: 300, height: 20 },
            { x: 1800, y: 600, width: 400, height: 20 },
            
            // Mid-level platforms (lowered for easier jumping)
            { x: 300, y: 500, width: 150, height: 20 },
            { x: 600, y: 480, width: 150, height: 20 },
            { x: 900, y: 460, width: 150, height: 20 },
            { x: 1200, y: 480, width: 150, height: 20 },
            { x: 1500, y: 500, width: 150, height: 20 },
            
            // Higher platforms (more reachable)
            { x: 450, y: 380, width: 120, height: 20 },
            { x: 750, y: 360, width: 120, height: 20 },
            { x: 1050, y: 360, width: 120, height: 20 },
            { x: 1350, y: 380, width: 120, height: 20 },
            
            // Stepping stones to final area
            { x: 2000, y: 550, width: 150, height: 20 },
            { x: 2200, y: 500, width: 150, height: 20 },
            
            // Final platform area (raised higher)
            { x: 2400, y: 450, width: 500, height: 20 }
        ];
        
        coins = [
            { x: 350, y: 460, width: 20, height: 20 },
            { x: 650, y: 440, width: 20, height: 20 },
            { x: 950, y: 420, width: 20, height: 20 },
            { x: 500, y: 340, width: 20, height: 20 },
            { x: 800, y: 320, width: 20, height: 20 },
            // Removed coin at 1100, 320 - conflicts with star
            { x: 1250, y: 440, width: 20, height: 20 },
            { x: 1550, y: 460, width: 20, height: 20 },
            { x: 2050, y: 510, width: 20, height: 20 },
            { x: 2250, y: 560, width: 20, height: 20 },
            
            // Square of coins (5x5 grid)
            { x: 1700, y: 400, width: 20, height: 20 },
            { x: 1730, y: 400, width: 20, height: 20 },
            { x: 1760, y: 400, width: 20, height: 20 },
            { x: 1790, y: 400, width: 20, height: 20 },
            { x: 1820, y: 400, width: 20, height: 20 },
            
            { x: 1700, y: 430, width: 20, height: 20 },
            { x: 1730, y: 430, width: 20, height: 20 },
            { x: 1760, y: 430, width: 20, height: 20 },
            { x: 1790, y: 430, width: 20, height: 20 },
            { x: 1820, y: 430, width: 20, height: 20 },
            
            { x: 1700, y: 460, width: 20, height: 20 },
            { x: 1730, y: 460, width: 20, height: 20 },
            { x: 1760, y: 460, width: 20, height: 20 },
            { x: 1790, y: 460, width: 20, height: 20 },
            { x: 1820, y: 460, width: 20, height: 20 },
            
            { x: 1700, y: 490, width: 20, height: 20 },
            { x: 1730, y: 490, width: 20, height: 20 },
            { x: 1760, y: 490, width: 20, height: 20 },
            { x: 1790, y: 490, width: 20, height: 20 },
            { x: 1820, y: 490, width: 20, height: 20 },
            
            { x: 1700, y: 520, width: 20, height: 20 },
            { x: 1730, y: 520, width: 20, height: 20 },
            { x: 1760, y: 520, width: 20, height: 20 },
            { x: 1790, y: 520, width: 20, height: 20 },
            { x: 1820, y: 520, width: 20, height: 20 }
        ];
        
        // Random enemy types (0-3 for different sprites in the sheet)
        enemies = [
            { x: 550, y: 568, width: 32, height: 32, velocityX: 2, minX: 500, maxX: 750, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            { x: 950, y: 568, width: 32, height: 32, velocityX: 2, minX: 900, maxX: 1250, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            { x: 1450, y: 568, width: 32, height: 32, velocityX: 2, minX: 1400, maxX: 1650, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            { x: 1850, y: 568, width: 32, height: 32, velocityX: 2, minX: 1800, maxX: 2150, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            
            // Enemies on 3rd platform (higher platforms)
            { x: 470, y: 348, width: 32, height: 32, velocityX: 1.5, minX: 450, maxX: 550, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            { x: 770, y: 328, width: 32, height: 32, velocityX: 1.5, minX: 750, maxX: 850, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) },
            { x: 1070, y: 328, width: 32, height: 32, velocityX: 1.5, minX: 1050, maxX: 1150, dying: false, deathTimer: 0, type: Math.floor(Math.random() * 4) }
        ];
        
        // Clouds for decoration
        clouds = [
            { x: 200, y: 100, width: 80, height: 40 },
            { x: 600, y: 150, width: 100, height: 50 },
            { x: 1000, y: 80, width: 90, height: 45 },
            { x: 1400, y: 120, width: 110, height: 55 },
            { x: 1800, y: 90, width: 85, height: 42 },
            { x: 2200, y: 140, width: 95, height: 48 },
            { x: 2600, y: 110, width: 100, height: 50 }
        ];
        
        // Power star in the middle of the level
        powerStar = { x: 1100, y: 300, width: 30, height: 30, collected: false };
        
        // Question blocks
        questionBlocks = [
            { x: 300, y: 480, width: 40, height: 40, hit: false, hasItem: true }
        ];
        
        mushrooms = [];
        
        // Goal (castle with flag) - adjusted for new platform height
        goal = { x: 2700, y: 330, width: 80, height: 120 };
    }

    // Input handling
    $(document).keydown(function(e) {
        keys[e.key] = true;
        
        // Jump - only with spacebar
        if (e.key === ' ' && player.onGround && gameState === 'playing') {
            player.velocityY = -JUMP_POWER;
            player.onGround = false;
        }
        
        // Restart
        if (e.key === ' ' && (gameState === 'gameOver' || gameState === 'won')) {
            restartGame();
        }
    });
    
    $(document).keyup(function(e) {
        keys[e.key] = false;
    });
    
    // Update player
    function updatePlayer() {
        // Horizontal movement
        if (keys['ArrowLeft'] || keys['a']) {
            player.velocityX = -MOVE_SPEED;
            player.facingRight = false;
        } else if (keys['ArrowRight'] || keys['d']) {
            player.velocityX = MOVE_SPEED;
            player.facingRight = true;
        } else {
            player.velocityX *= FRICTION;
        }
        
        // Apply gravity
        if (!player.onGround) {
            player.velocityY += GRAVITY;
        }
        
        // Update position
        player.x += player.velocityX;
        player.y += player.velocityY;
        
        // Check platform collisions
        player.onGround = false;
        
        for (let platform of platforms) {
            if (checkCollision(player, platform)) {
                // Landing on top
                if (player.velocityY > 0 && player.y + player.height - player.velocityY <= platform.y) {
                    player.y = platform.y - player.height;
                    player.velocityY = 0;
                    player.onGround = true;
                }
                // Hitting from below
                else if (player.velocityY < 0 && player.y - player.velocityY >= platform.y + platform.height) {
                    player.y = platform.y + platform.height;
                    player.velocityY = 0;
                }
                // Side collision
                else {
                    if (player.velocityX > 0) {
                        player.x = platform.x - player.width;
                    } else if (player.velocityX < 0) {
                        player.x = platform.x + platform.width;
                    }
                    player.velocityX = 0;
                }
            }
        }
        
        // Invincibility timer
        if (player.invincible) {
            player.invincibleTimer--;
            if (player.invincibleTimer <= 0) {
                player.invincible = false;
            }
        }
        
        // Power timer
        if (player.powered) {
            player.powerTimer--;
            if (player.powerTimer <= 0) {
                player.powered = false;
            }
        }
        
        // Check if fell off
        if (player.y > 1000) {
            loseLife();
        }
    }
    
    // Update enemies
    function updateEnemies() {
        for (let i = enemies.length - 1; i >= 0; i--) {
            let enemy = enemies[i];
            
            if (enemy.dying) {
                enemy.deathTimer--;
                enemy.y += 3; // Fall down
                if (enemy.deathTimer <= 0) {
                    enemies.splice(i, 1);
                }
            } else {
                enemy.x += enemy.velocityX;
                
                // Bounce between boundaries
                if (enemy.x <= enemy.minX || enemy.x >= enemy.maxX) {
                    enemy.velocityX *= -1;
                }
            }
        }
    }
    
    // Update camera
    function updateCamera() {
        camera.x = player.x - canvas.width / 3;
        camera.y = 0;
        
        // Clamp camera
        if (camera.x < 0) camera.x = 0;
    }
    
    // Check collision
    function checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    // Collect coins
    function checkCoinCollection() {
        for (let i = coins.length - 1; i >= 0; i--) {
            if (checkCollision(player, coins[i])) {
                coins.splice(i, 1);
                score += 1;
                
                // Get a life every 100 coins
                if (score % 100 === 0) {
                    lives++;
                }
                
                updateUI();
            }
        }
    }
    
    // Check enemy collision
    function checkEnemyCollision() {
        if (player.invincible && !player.powered) return;
        
        for (let i = enemies.length - 1; i >= 0; i--) {
            let enemy = enemies[i];
            if (enemy.dying) continue;
            
            if (checkCollision(player, enemy)) {
                // Check if player jumped on enemy's head
                if (player.velocityY > 0 && player.y + player.height - player.velocityY <= enemy.y + 10) {
                    // Jumped on enemy - kill it
                    enemy.dying = true;
                    enemy.deathTimer = 30;
                    enemy.velocityX = 0;
                    score += 10;
                    player.velocityY = -8; // Bounce up
                    updateUI();
                } else if (player.powered) {
                    // Kill enemy when powered - flip animation like Mario
                    enemy.dying = true;
                    enemy.deathTimer = 30;
                    enemy.velocityX = 0;
                    score += 10;
                    updateUI();
                } else {
                    // Hit by enemy
                    if (player.isBig) {
                        // Shrink back to small
                        shrinkPlayer();
                    } else {
                        // Die
                        loseLife();
                    }
                    break;
                }
            }
        }
    }
    
    // Grow player
    function growPlayer() {
        player.isBig = true;
        player.y -= 20; // Adjust position so feet stay in place
        player.width = 50;
        player.height = 60;
    }
    
    // Shrink player
    function shrinkPlayer() {
        player.isBig = false;
        player.width = 32;
        player.height = 32;
        player.invincible = true;
        player.invincibleTimer = 120; // 2 seconds invincibility
    }
    
    // Check power star collection
    function checkPowerStarCollection() {
        if (powerStar && !powerStar.collected && checkCollision(player, powerStar)) {
            powerStar.collected = true;
            gameState = 'starAnimation';
            player.velocityX = 0;
            player.velocityY = 0;
            deathAnimationTimer = 60; // 1 second animation
        }
    }
    
    // Update star collection animation
    function updateStarAnimation() {
        deathAnimationTimer--;
        
        // Jump up and spin
        if (deathAnimationTimer > 30) {
            player.y -= 2;
        } else {
            player.y += 2;
        }
        
        if (deathAnimationTimer <= 0) {
            gameState = 'playing';
            player.powered = true;
            player.powerTimer = 600; // 10 seconds at 60fps
            player.invincible = true;
            player.invincibleTimer = 600;
        }
    }
    
    // Check win condition
    function checkWinCondition() {
        if (checkCollision(player, goal)) {
            gameState = 'winAnimation';
            player.velocityX = 0;
            player.velocityY = 0;
            deathAnimationTimer = 120; // 2 second animation
        }
    }
    
    // Update win animation
    function updateWinAnimation() {
        deathAnimationTimer--;
        
        // Walk into castle
        if (deathAnimationTimer > 60) {
            player.x += 1;
        } else if (deathAnimationTimer > 30) {
            // Jump celebration
            player.y -= 2;
        } else {
            player.y += 2;
        }
        
        if (deathAnimationTimer <= 0) {
            gameState = 'won';
            $('#game-won').removeClass('hidden');
        }
    }
    
    // Lose a life
    function loseLife() {
        if (gameState === 'dying') return; // Already dying
        
        lives--;
        updateUI();
        gameState = 'dying';
        deathAnimationTimer = 60; // 1 second animation
        player.velocityX = 0;
        player.velocityY = -10; // Jump up like Mario
    }
    
    // Update death animation
    function updateDeathAnimation() {
        deathAnimationTimer--;
        
        // Player flies up then falls down
        player.velocityY += GRAVITY;
        player.y += player.velocityY;
        
        if (deathAnimationTimer <= 0) {
            if (lives <= 0) {
                gameState = 'gameOver';
                $('#game-over').removeClass('hidden');
            } else {
                // Reset player position
                gameState = 'playing';
                player.x = 100;
                player.y = 300;
                player.velocityX = 0;
                player.velocityY = 0;
                player.invincible = true;
                player.invincibleTimer = 120; // 2 seconds at 60fps
            }
        }
    }
    
    // Update UI
    function updateUI() {
        $('#score').text('Score: ' + score);
        
        // Draw lives as mini Kiro logos with eyes
        let livesHTML = 'Lives: ';
        for (let i = 0; i < lives; i++) {
            livesHTML += '<span style="display:inline-block;width:25px;height:25px;background:#790ECB;margin:0 3px;border-radius:3px;position:relative;">' +
                '<span style="position:absolute;width:6px;height:6px;background:white;top:7px;left:5px;"></span>' +
                '<span style="position:absolute;width:6px;height:6px;background:white;top:7px;right:5px;"></span>' +
                '<span style="position:absolute;width:2px;height:2px;background:black;top:9px;left:7px;"></span>' +
                '<span style="position:absolute;width:2px;height:2px;background:black;top:9px;right:7px;"></span>' +
                '</span>';
        }
        $('#lives').html(livesHTML);
    }
    
    // Restart game
    function restartGame() {
        gameState = 'playing';
        score = 0;
        lives = 3;
        player.x = 100;
        player.y = 300;
        player.velocityX = 0;
        player.velocityY = 0;
        player.invincible = false;
        player.powered = false;
        player.powerTimer = 0;
        player.facingRight = true;
        player.isBig = false;
        player.width = 32;
        player.height = 32;
        camera.x = 0;
        camera.y = 0;
        
        initLevel();
        updateUI();
        
        $('#game-over').addClass('hidden');
        $('#game-won').addClass('hidden');
    }
    
    // Check question block hits
    function checkQuestionBlocks() {
        for (let block of questionBlocks) {
            if (block.hit) continue;
            
            // Check if player hit block from below
            if (player.velocityY < 0 && 
                player.x + player.width > block.x + 5 && 
                player.x < block.x + block.width - 5 &&
                player.y <= block.y + block.height && 
                player.y >= block.y) {
                
                block.hit = true;
                player.velocityY = 0;
                player.y = block.y + block.height;
                
                if (block.hasItem) {
                    // Spawn mushroom on top of block
                    mushrooms.push({
                        x: block.x + 5,
                        y: block.y - 30,
                        width: 30,
                        height: 30,
                        velocityX: 2,
                        velocityY: 0,
                        onGround: false
                    });
                    console.log('Mushroom spawned!');
                }
            }
        }
    }
    
    // Update mushrooms
    function updateMushrooms() {
        for (let i = mushrooms.length - 1; i >= 0; i--) {
            let mushroom = mushrooms[i];
            
            // Apply gravity
            mushroom.velocityY += GRAVITY;
            mushroom.x += mushroom.velocityX;
            mushroom.y += mushroom.velocityY;
            
            mushroom.onGround = false;
            
            // Check platform collisions
            for (let platform of platforms) {
                if (checkCollision(mushroom, platform)) {
                    if (mushroom.velocityY > 0 && mushroom.y + mushroom.height - mushroom.velocityY <= platform.y + 5) {
                        mushroom.y = platform.y - mushroom.height;
                        mushroom.velocityY = 0;
                        mushroom.onGround = true;
                    }
                }
            }
            
            // Check question block collisions
            for (let block of questionBlocks) {
                if (checkCollision(mushroom, block)) {
                    if (mushroom.velocityX > 0) {
                        mushroom.velocityX = -2;
                    } else {
                        mushroom.velocityX = 2;
                    }
                }
            }
            
            // Bounce off edges
            if (mushroom.x < 0) {
                mushroom.x = 0;
                mushroom.velocityX = 2;
            }
            if (mushroom.x > 3000) {
                mushroom.x = 3000;
                mushroom.velocityX = -2;
            }
            
            // Check player collision
            if (checkCollision(player, mushroom)) {
                mushrooms.splice(i, 1);
                if (!player.isBig) {
                    growPlayer();
                }
                score += 50;
                updateUI();
            }
            
            // Remove if fell off
            if (mushroom.y > 1000) {
                mushrooms.splice(i, 1);
            }
        }
    }

    // Draw functions
    function draw() {
        // Clear canvas
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Save context and apply camera transform
        ctx.save();
        ctx.translate(-camera.x, -camera.y);
        
        // Draw clouds
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        for (let cloud of clouds) {
            // Draw fluffy cloud shape
            ctx.beginPath();
            ctx.arc(cloud.x + 20, cloud.y + 20, 20, 0, Math.PI * 2);
            ctx.arc(cloud.x + 40, cloud.y + 15, 25, 0, Math.PI * 2);
            ctx.arc(cloud.x + 60, cloud.y + 20, 20, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Draw platforms
        ctx.fillStyle = '#790ECB'; // Kiro purple
        for (let platform of platforms) {
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            // Add border for depth
            ctx.strokeStyle = '#9a3ee0';
            ctx.lineWidth = 2;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
        }
        
        // Draw question blocks
        for (let block of questionBlocks) {
            if (block.hit) {
                // Empty block
                ctx.fillStyle = '#8B4513';
                ctx.fillRect(block.x, block.y, block.width, block.height);
                ctx.strokeStyle = '#654321';
            } else {
                // Question block
                ctx.fillStyle = '#FFD700';
                ctx.fillRect(block.x, block.y, block.width, block.height);
                ctx.strokeStyle = '#FFA500';
                
                // Draw question mark
                ctx.fillStyle = 'white';
                ctx.font = 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', block.x + block.width/2, block.y + block.height/2);
            }
            ctx.lineWidth = 3;
            ctx.strokeRect(block.x, block.y, block.width, block.height);
        }
        
        // Draw mushrooms
        for (let mushroom of mushrooms) {
            // Mushroom cap
            ctx.fillStyle = '#FF0000';
            ctx.beginPath();
            ctx.arc(mushroom.x + mushroom.width/2, mushroom.y + 12, 15, Math.PI, 0);
            ctx.fill();
            
            // White spots
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(mushroom.x + 8, mushroom.y + 8, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(mushroom.x + 22, mushroom.y + 8, 4, 0, Math.PI * 2);
            ctx.fill();
            
            // Mushroom stem
            ctx.fillStyle = '#FFEECC';
            ctx.fillRect(mushroom.x + 10, mushroom.y + 12, 10, 15);
            
            // Eyes
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(mushroom.x + 12, mushroom.y + 18, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(mushroom.x + 18, mushroom.y + 18, 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Draw coins
        ctx.fillStyle = '#FFD700';
        for (let coin of coins) {
            ctx.beginPath();
            ctx.arc(coin.x + coin.width/2, coin.y + coin.height/2, coin.width/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFA500';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Draw power star
        if (powerStar && !powerStar.collected) {
            ctx.save();
            ctx.translate(powerStar.x + powerStar.width/2, powerStar.y + powerStar.height/2);
            ctx.rotate(Date.now() / 500); // Rotate the star
            
            ctx.fillStyle = '#FFD700';
            ctx.strokeStyle = '#FFA500';
            ctx.lineWidth = 2;
            
            // Draw 5-pointed star
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                let angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                let x = Math.cos(angle) * 15;
                let y = Math.sin(angle) * 15;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        
        // Draw enemies
        for (let enemy of enemies) {
            ctx.save();
            
            if (enemy.dying) {
                // Flip upside down when dying
                ctx.translate(enemy.x + enemy.width/2, enemy.y + enemy.height/2);
                ctx.rotate(Math.PI + (30 - enemy.deathTimer) * 0.3);
                ctx.translate(-enemy.width/2, -enemy.height/2);
                
                if (enemySprite.complete && enemySprite.naturalWidth > 0) {
                    // Draw from sprite sheet (assuming 32x32 sprites in a row)
                    ctx.drawImage(enemySprite, enemy.type * 32, 0, 32, 32, 0, 0, enemy.width, enemy.height);
                } else {
                    // Fallback
                    ctx.fillStyle = '#ff4444';
                    ctx.fillRect(0, 0, enemy.width, enemy.height);
                }
            } else {
                // Flip sprite if moving left
                if (enemy.velocityX < 0) {
                    ctx.translate(enemy.x + enemy.width, enemy.y);
                    ctx.scale(-1, 1);
                    
                    if (enemySprite.complete && enemySprite.naturalWidth > 0) {
                        ctx.drawImage(enemySprite, enemy.type * 32, 0, 32, 32, 0, 0, enemy.width, enemy.height);
                    } else {
                        // Fallback turtle
                        drawFallbackEnemy(0, 0, enemy);
                    }
                } else {
                    if (enemySprite.complete && enemySprite.naturalWidth > 0) {
                        ctx.drawImage(enemySprite, enemy.type * 32, 0, 32, 32, enemy.x, enemy.y, enemy.width, enemy.height);
                    } else {
                        // Fallback turtle
                        drawFallbackEnemy(enemy.x, enemy.y, enemy);
                    }
                }
            }
            
            ctx.restore();
        }
        
        function drawFallbackEnemy(x, y, enemy) {
            // Shell
            ctx.fillStyle = '#00AA00';
            ctx.beginPath();
            ctx.ellipse(x + 16, y + 18, 16, 12, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Shell pattern
            ctx.strokeStyle = '#006600';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x + 16, y + 18, 10, 0, Math.PI * 2);
            ctx.stroke();
            
            // Head
            ctx.fillStyle = '#FFCC66';
            ctx.beginPath();
            ctx.arc(x + 22, y + 12, 6, 0, Math.PI * 2);
            ctx.fill();
            
            // Eyes
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(x + 24, y + 11, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(x + 25, y + 11, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Draw goal (castle with flag)
        // Main castle body
        ctx.fillStyle = '#555555';
        ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
        
        // Castle towers
        ctx.fillStyle = '#666666';
        ctx.fillRect(goal.x + 5, goal.y - 20, 20, 140);
        ctx.fillRect(goal.x + 55, goal.y - 20, 20, 140);
        
        // Tower tops (battlements)
        ctx.fillStyle = '#777777';
        for (let i = 0; i < 3; i++) {
            ctx.fillRect(goal.x + 5 + i * 7, goal.y - 25, 5, 5);
            ctx.fillRect(goal.x + 55 + i * 7, goal.y - 25, 5, 5);
        }
        
        // Castle door
        ctx.fillStyle = '#333333';
        ctx.fillRect(goal.x + 30, goal.y + 80, 20, 40);
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 2;
        ctx.strokeRect(goal.x + 30, goal.y + 80, 20, 40);
        
        // Windows
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(goal.x + 15, goal.y + 30, 10, 10);
        ctx.fillRect(goal.x + 55, goal.y + 30, 10, 10);
        ctx.fillRect(goal.x + 35, goal.y + 50, 10, 10);
        
        // Flag pole
        ctx.fillStyle = '#333333';
        ctx.fillRect(goal.x + goal.width + 5, goal.y - 30, 3, 90);
        
        // Flag
        ctx.fillStyle = '#00ff00';
        ctx.beginPath();
        ctx.moveTo(goal.x + goal.width + 8, goal.y - 25);
        ctx.lineTo(goal.x + goal.width + 48, goal.y - 10);
        ctx.lineTo(goal.x + goal.width + 8, goal.y + 5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#00cc00';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw player
        let showPlayer = true;
        if (player.invincible && !player.powered && gameState !== 'starAnimation') {
            showPlayer = Math.floor(Date.now() / 100) % 2 === 0;
        }
        
        if (showPlayer && gameState !== 'winAnimation' || (gameState === 'winAnimation' && deathAnimationTimer > 0)) {
            ctx.save();
            
            // Flip horizontally if facing left
            if (!player.facingRight) {
                ctx.translate(player.x + player.width, player.y);
                ctx.scale(-1, 1);
                ctx.translate(-player.x, -player.y);
            }
            
            // Rotate during star animation
            if (gameState === 'starAnimation') {
                ctx.translate(player.x + player.width/2, player.y + player.height/2);
                ctx.rotate((60 - deathAnimationTimer) * 0.2);
                ctx.translate(-player.width/2, -player.height/2);
            }
            
            if (player.sprite.complete && player.sprite.naturalWidth > 0) {
                if (gameState === 'starAnimation') {
                    ctx.drawImage(player.sprite, 0, 0, player.width, player.height);
                } else {
                    ctx.drawImage(player.sprite, player.x, player.y, player.width, player.height);
                }
            } else {
                // Fallback Kiro character with rainbow effect when powered
                let playerColor;
                if (player.powered || gameState === 'starAnimation') {
                    // Rainbow cycling effect
                    const colors = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'];
                    const colorIndex = Math.floor(Date.now() / 100) % colors.length;
                    playerColor = colors[colorIndex];
                } else {
                    playerColor = '#790ECB';
                }
                
                ctx.fillStyle = playerColor;
                if (gameState === 'starAnimation') {
                    ctx.fillRect(0, 0, player.width, player.height);
                } else {
                    ctx.fillRect(player.x, player.y, player.width, player.height);
                }
                
                // Add eyes
                ctx.fillStyle = 'white';
                let eyeX = gameState === 'starAnimation' ? 0 : player.x;
                let eyeY = gameState === 'starAnimation' ? 0 : player.y;
                ctx.fillRect(eyeX + 12, eyeY + 15, 10, 10);
                ctx.fillRect(eyeX + 28, eyeY + 15, 10, 10);
                
                // Add pupils
                ctx.fillStyle = 'black';
                ctx.fillRect(eyeX + 16, eyeY + 19, 4, 4);
                ctx.fillRect(eyeX + 32, eyeY + 19, 4, 4);
                
                // Add smile
                ctx.strokeStyle = 'white';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(eyeX + 25, eyeY + 30, 10, 0, Math.PI);
                ctx.stroke();
            }
            
            ctx.restore();
        }
        
        ctx.restore();
    }
    
    // Game loop
    function gameLoop() {
        if (gameState === 'playing') {
            updatePlayer();
            updateEnemies();
            updateMushrooms();
            updateCamera();
            checkQuestionBlocks();
            checkCoinCollection();
            checkPowerStarCollection();
            checkEnemyCollision();
            checkWinCondition();
        } else if (gameState === 'dying') {
            updateDeathAnimation();
        } else if (gameState === 'starAnimation') {
            updateStarAnimation();
            updateCamera();
        } else if (gameState === 'winAnimation') {
            updateWinAnimation();
            updateCamera();
        }
        
        draw();
        requestAnimationFrame(gameLoop);
    }
    
    // Initialize and start game
    initLevel();
    updateUI();
    gameLoop();
});
