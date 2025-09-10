class GalagaGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        // Game state
        this.gameState = 'menu'; // menu, playing, gameOver, paused
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.highScore = localStorage.getItem('galagaHighScore') || 0;
        
        // Player
        this.player = {
            x: this.width / 2,
            y: this.height - 60,
            width: 40,
            height: 30,
            speed: 6,
            bullets: [],
            invulnerable: false,
            invulnerabilityTime: 0,
            powerLevel: 1
        };
        
        // Enemies
        this.enemies = [];
        this.enemyBullets = [];
        this.enemyFormation = [];
        this.enemyTypes = ['scout', 'fighter', 'bomber', 'commander'];
        
        // Game objects
        this.stars = [];
        this.explosions = [];
        this.powerUps = [];
        this.particles = [];
        
        // Controls
        this.keys = {};
        this.mouseX = 0;
        this.lastShot = 0;
        this.shootDelay = 250; // milliseconds between shots
        
        // Timing
        this.lastTime = 0;
        this.enemySpawnTimer = 0;
        this.enemyShootTimer = 0;
        this.powerUpTimer = 0;
        
        // Visual effects
        this.screenShake = 0;
        this.flashEffect = 0;
        
        this.init();
    }
    
    init() {
        this.createStars();
        this.createEnemyFormation();
        this.setupEventListeners();
        this.gameLoop();
    }
    
    createStars() {
        for (let i = 0; i < 150; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 1 + 0.2,
                brightness: Math.random() * 0.8 + 0.2,
                twinkle: Math.random() * Math.PI * 2
            });
        }
    }
    
    createEnemyFormation() {
        const rows = 6;
        const cols = 10;
        const spacing = 60;
        const startX = (this.width - (cols - 1) * spacing) / 2;
        const startY = 80;
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const enemyType = this.enemyTypes[Math.min(row, this.enemyTypes.length - 1)];
                this.enemyFormation.push({
                    x: startX + col * spacing,
                    y: startY + row * spacing,
                    width: 30,
                    height: 25,
                    health: this.getEnemyHealth(enemyType),
                    maxHealth: this.getEnemyHealth(enemyType),
                    type: enemyType,
                    originalX: startX + col * spacing,
                    originalY: startY + row * spacing,
                    movementPhase: 0,
                    movementTimer: 0,
                    movementSpeed: this.getEnemySpeed(enemyType),
                    shootTimer: 0,
                    shootDelay: this.getEnemyShootDelay(enemyType),
                    lastShot: 0
                });
            }
        }
    }
    
    getEnemyHealth(type) {
        const healthMap = {
            'scout': 1,
            'fighter': 2,
            'bomber': 3,
            'commander': 4
        };
        return healthMap[type] || 1;
    }
    
    getEnemySpeed(type) {
        const speedMap = {
            'scout': 2,
            'fighter': 1.5,
            'bomber': 1,
            'commander': 0.8
        };
        return speedMap[type] || 1;
    }
    
    getEnemyShootDelay(type) {
        const delayMap = {
            'scout': 3000,
            'fighter': 2500,
            'bomber': 4000,
            'commander': 2000
        };
        return delayMap[type] || 3000;
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            
            if (e.code === 'Space' && this.gameState === 'menu') {
                this.startGame();
            }
            
            if (e.code === 'Escape' && this.gameState === 'playing') {
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Mouse controls
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
        });
        
        this.canvas.addEventListener('click', (e) => {
            if (this.gameState === 'menu') {
                this.startGame();
            }
        });
        
        // Start game button
        const startBtn = document.getElementById('startGame');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.startGame();
            });
        }
    }
    
    startGame() {
        this.gameState = 'playing';
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.enemies = [...this.enemyFormation];
        this.player.bullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerUps = [];
        this.particles = [];
        this.player.powerLevel = 1;
        
        // Hide start button
        const startBtn = document.getElementById('startGame');
        if (startBtn) {
            startBtn.style.display = 'none';
        }
        
        // Hide game overlay
        const overlay = document.getElementById('gameOverlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
        
        // Update UI
        this.updateUI();
    }
    
    togglePause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
        } else if (this.gameState === 'paused') {
            this.gameState = 'playing';
        }
    }
    
    update(deltaTime) {
        if (this.gameState !== 'playing') return;
        
        this.updatePlayer(deltaTime);
        this.updateEnemies(deltaTime);
        this.updateBullets(deltaTime);
        this.updateCollisions();
        this.updateStars(deltaTime);
        this.updateExplosions(deltaTime);
        this.updatePowerUps(deltaTime);
        this.updateParticles(deltaTime);
        this.updateEffects(deltaTime);
        
        // Check win condition
        if (this.enemies.length === 0) {
            this.nextLevel();
        }
        
        // Check game over
        if (this.lives <= 0) {
            this.gameOver();
        }
        
        // Update UI
        this.updateUI();
    }
    
    updatePlayer(deltaTime) {
        // Movement
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            this.player.x -= this.player.speed;
        }
        if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            this.player.x += this.player.speed;
        }
        
        // Mouse movement
        if (Math.abs(this.mouseX - this.player.x) > 5) {
            this.player.x += (this.mouseX - this.player.x) * 0.1;
        }
        
        // Keep player in bounds
        this.player.x = Math.max(this.player.width / 2, Math.min(this.width - this.player.width / 2, this.player.x));
        
        // Shooting
        if (this.keys['Space'] && Date.now() - this.lastShot > this.shootDelay) {
            this.shoot();
            this.lastShot = Date.now();
        }
        
        // Update bullets
        this.player.bullets.forEach((bullet, index) => {
            bullet.y -= bullet.speed;
            if (bullet.y < 0) {
                this.player.bullets.splice(index, 1);
            }
        });
        
        // Update invulnerability
        if (this.player.invulnerable) {
            this.player.invulnerabilityTime -= deltaTime;
            if (this.player.invulnerabilityTime <= 0) {
                this.player.invulnerable = false;
            }
        }
    }
    
    shoot() {
        const bulletCount = Math.min(this.player.powerLevel, 3);
        const spread = 15;
        
        for (let i = 0; i < bulletCount; i++) {
            const offset = (i - (bulletCount - 1) / 2) * spread;
            this.player.bullets.push({
                x: this.player.x + offset,
                y: this.player.y - 10,
                width: 4,
                height: 12,
                speed: 10,
                damage: 1
            });
        }
        
        // Add screen shake
        this.screenShake = 5;
    }
    
    updateEnemies(deltaTime) {
        this.enemySpawnTimer += deltaTime;
        this.enemyShootTimer += deltaTime;
        
        // Move enemies in formation
        this.enemies.forEach((enemy, index) => {
            enemy.movementTimer += deltaTime;
            enemy.shootTimer += deltaTime;
            
            if (enemy.movementTimer > 3000) {
                enemy.movementPhase = (enemy.movementPhase + 1) % 6;
                enemy.movementTimer = 0;
            }
            
            // Formation movement pattern
            switch (enemy.movementPhase) {
                case 0: // Move right
                    enemy.x = enemy.originalX + Math.sin(enemy.movementTimer / 1000) * 40;
                    break;
                case 1: // Move down
                    enemy.y = enemy.originalY + Math.sin(enemy.movementTimer / 1000) * 30;
                    break;
                case 2: // Move left
                    enemy.x = enemy.originalX - Math.sin(enemy.movementTimer / 1000) * 40;
                    break;
                case 3: // Move up
                    enemy.y = enemy.originalY - Math.sin(enemy.movementTimer / 1000) * 30;
                    break;
                case 4: // Diagonal movement
                    enemy.x = enemy.originalX + Math.sin(enemy.movementTimer / 1000) * 30;
                    enemy.y = enemy.originalY + Math.cos(enemy.movementTimer / 1000) * 20;
                    break;
                case 5: // Circular movement
                    enemy.x = enemy.originalX + Math.cos(enemy.movementTimer / 1000) * 25;
                    enemy.y = enemy.originalY + Math.sin(enemy.movementTimer / 1000) * 25;
                    break;
            }
            
            // Enemy shooting
            if (enemy.shootTimer > enemy.shootDelay && Math.random() < 0.01) {
                this.enemyShoot(enemy);
                enemy.shootTimer = 0;
            }
        });
        
        // Reset timers
        if (this.enemySpawnTimer > 5000) {
            this.enemySpawnTimer = 0;
        }
        if (this.enemyShootTimer > 2000) {
            this.enemyShootTimer = 0;
        }
    }
    
    enemyShoot(enemy) {
        this.enemyBullets.push({
            x: enemy.x,
            y: enemy.y + enemy.height,
            width: 3,
            height: 8,
            speed: 4,
            damage: 1
        });
    }
    
    updateBullets(deltaTime) {
        // Update enemy bullets
        this.enemyBullets.forEach((bullet, index) => {
            bullet.y += bullet.speed;
            if (bullet.y > this.height) {
                this.enemyBullets.splice(index, 1);
            }
        });
    }
    
    updateCollisions() {
        // Player bullets vs enemies
        this.player.bullets.forEach((bullet, bulletIndex) => {
            this.enemies.forEach((enemy, enemyIndex) => {
                if (this.checkCollision(bullet, enemy)) {
                    // Remove bullet
                    this.player.bullets.splice(bulletIndex, 1);
                    
                    // Damage enemy
                    enemy.health -= bullet.damage;
                    
                    if (enemy.health <= 0) {
                        // Remove enemy
                        this.enemies.splice(enemyIndex, 1);
                        
                        // Create explosion
                        this.createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, 25);
                        
                        // Create particles
                        this.createParticles(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, enemy.type);
                        
                        // Add score
                        this.score += this.getEnemyScore(enemy.type);
                        
                        // Screen shake
                        this.screenShake = 8;
                    } else {
                        // Hit effect
                        this.createHitEffect(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
                    }
                }
            });
        });
        
        // Enemy bullets vs player
        this.enemyBullets.forEach((bullet, index) => {
            if (!this.player.invulnerable && this.checkCollision(bullet, this.player)) {
                this.enemyBullets.splice(index, 1);
                this.lives--;
                
                // Create explosion
                this.createExplosion(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2, 35);
                
                // Screen shake
                this.screenShake = 15;
                
                // Make player invulnerable
                this.player.invulnerable = true;
                this.player.invulnerabilityTime = 2000;
                
                // Reset player position
                this.player.x = this.width / 2;
                
                // Flash effect
                this.flashEffect = 1;
            }
        });
    }
    
    getEnemyScore(type) {
        const scoreMap = {
            'scout': 100,
            'fighter': 200,
            'bomber': 300,
            'commander': 500
        };
        return scoreMap[type] || 100;
    }
    
    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    createExplosion(x, y, size) {
        this.explosions.push({
            x: x,
            y: y,
            size: size,
            timer: 0,
            maxTimer: 800,
            particles: []
        });
        
        // Create explosion particles
        for (let i = 0; i < 20; i++) {
            this.explosions[this.explosions.length - 1].particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 1,
                decay: 0.02
            });
        }
    }
    
    createHitEffect(x, y) {
        this.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.5) * 5,
            life: 1,
            decay: 0.05,
            color: '#ff6b6b'
        });
    }
    
    createParticles(x, y, type) {
        const colors = {
            'scout': '#ff6b6b',
            'fighter': '#feca57',
            'bomber': '#a55eea',
            'commander': '#26de81'
        };
        
        const color = colors[type] || '#6366f1';
        
        for (let i = 0; i < 15; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 1,
                decay: 0.03,
                color: color,
                size: Math.random() * 3 + 1
            });
        }
    }
    
    updateStars(deltaTime) {
        this.stars.forEach(star => {
            star.y += star.speed;
            star.twinkle += 0.1;
            if (star.y > this.height) {
                star.y = 0;
                star.x = Math.random() * this.width;
            }
        });
    }
    
    updateExplosions(deltaTime) {
        this.explosions.forEach((explosion, index) => {
            explosion.timer += deltaTime;
            
            // Update explosion particles
            explosion.particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vx *= 0.98;
                particle.vy *= 0.98;
            });
            
            if (explosion.timer > explosion.maxTimer) {
                this.explosions.splice(index, 1);
            }
        });
    }
    
    updatePowerUps(deltaTime) {
        this.powerUpTimer += deltaTime;
        
        // Spawn power-ups occasionally
        if (this.powerUpTimer > 10000 && Math.random() < 0.01) {
            this.powerUps.push({
                x: Math.random() * (this.width - 20),
                y: -20,
                width: 20,
                height: 20,
                type: 'power',
                speed: 2
            });
            this.powerUpTimer = 0;
        }
        
        // Update power-ups
        this.powerUps.forEach((powerUp, index) => {
            powerUp.y += powerUp.speed;
            if (powerUp.y > this.height) {
                this.powerUps.splice(index, 1);
            }
        });
    }
    
    updateParticles(deltaTime) {
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
            }
        });
    }
    
    updateEffects(deltaTime) {
        // Update screen shake
        if (this.screenShake > 0) {
            this.screenShake *= 0.9;
            if (this.screenShake < 0.1) this.screenShake = 0;
        }
        
        // Update flash effect
        if (this.flashEffect > 0) {
            this.flashEffect *= 0.9;
            if (this.flashEffect < 0.01) this.flashEffect = 0;
        }
    }
    
    nextLevel() {
        this.level++;
        this.enemies = [...this.enemyFormation];
        this.enemySpawnTimer = 0;
        this.enemyShootTimer = 0;
        this.powerUpTimer = 0;
        
        // Increase difficulty
        this.shootDelay = Math.max(150, this.shootDelay - 25);
        
        // Level up animation
        this.flashEffect = 0.5;
    }
    
    gameOver() {
        this.gameState = 'gameOver';
        
        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('galagaHighScore', this.highScore);
        }
        
        // Call the onGameOver callback if it exists
        if (this.onGameOver && typeof this.onGameOver === 'function') {
            this.onGameOver();
        }
    }
    
    updateUI() {
        // Update score display
        const scoreElement = document.getElementById('gameScore');
        if (scoreElement) scoreElement.textContent = this.score;
        
        // Update level display
        const levelElement = document.getElementById('gameLevel');
        if (levelElement) levelElement.textContent = this.level;
        
        // Update lives display
        const livesElement = document.getElementById('gameLives');
        if (livesElement) livesElement.textContent = this.lives;
    }
    
    render() {
        // Clear canvas
        this.ctx.fillStyle = '#020617';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Apply screen shake
        if (this.screenShake > 0) {
            this.ctx.save();
            this.ctx.translate(
                (Math.random() - 0.5) * this.screenShake,
                (Math.random() - 0.5) * this.screenShake
            );
        }
        
        // Apply flash effect
        if (this.flashEffect > 0) {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${this.flashEffect * 0.3})`;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }
        
        // Draw stars
        this.drawStars();
        
        // Draw game elements based on state
        if (this.gameState === 'playing' || this.gameState === 'paused') {
            this.drawPlayer();
            this.drawEnemies();
            this.drawBullets();
            this.drawPowerUps();
            this.drawExplosions();
            this.drawParticles();
        }
        
        // Draw pause overlay
        if (this.gameState === 'paused') {
            this.drawPauseOverlay();
        }
        
        // Restore canvas state
        if (this.screenShake > 0) {
            this.ctx.restore();
        }
    }
    
    drawStars() {
        this.ctx.fillStyle = '#ffffff';
        this.stars.forEach(star => {
            const brightness = star.brightness + Math.sin(star.twinkle) * 0.3;
            this.ctx.globalAlpha = brightness;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
        this.ctx.globalAlpha = 1;
    }
    
    drawPlayer() {
        if (this.player.invulnerable && Math.floor(Date.now() / 100) % 2) {
            return; // Blink when invulnerable
        }
        
        // Player ship body
        this.ctx.fillStyle = '#06b6d4';
        this.ctx.beginPath();
        this.ctx.moveTo(this.player.x, this.player.y - this.player.height / 2);
        this.ctx.lineTo(this.player.x - this.player.width / 2, this.player.y + this.player.height / 2);
        this.ctx.lineTo(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Player ship details
        this.ctx.fillStyle = '#3b82f6';
        this.ctx.fillRect(this.player.x - 2, this.player.y - 5, 4, 10);
        
        // Engine glow
        this.ctx.fillStyle = '#8b5cf6';
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y + this.player.height / 2 + 8, 4, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Power level indicator
        if (this.player.powerLevel > 1) {
            this.ctx.fillStyle = '#10b981';
            this.ctx.fillRect(this.player.x - 15, this.player.y + 15, 30, 3);
        }
    }
    
    drawEnemies() {
        this.enemies.forEach(enemy => {
            const healthPercent = enemy.health / enemy.maxHealth;
            let color;
            
            switch (enemy.type) {
                case 'scout':
                    color = `hsl(0, 70%, ${50 + healthPercent * 30}%)`;
                    break;
                case 'fighter':
                    color = `hsl(30, 80%, ${50 + healthPercent * 30}%)`;
                    break;
                case 'bomber':
                    color = `hsl(270, 70%, ${50 + healthPercent * 30}%)`;
                    break;
                case 'commander':
                    color = `hsl(120, 70%, ${50 + healthPercent * 30}%)`;
                    break;
                default:
                    color = `hsl(240, 70%, ${50 + healthPercent * 30}%)`;
            }
            
            // Enemy body
            this.ctx.fillStyle = color;
            this.ctx.fillRect(enemy.x - enemy.width / 2, enemy.y - enemy.height / 2, enemy.width, enemy.height);
            
            // Enemy details
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillRect(enemy.x - 3, enemy.y - 3, 6, 6);
            
            // Health bar
            if (enemy.health < enemy.maxHealth) {
                this.ctx.fillStyle = '#ef4444';
                this.ctx.fillRect(enemy.x - enemy.width / 2, enemy.y - enemy.height / 2 - 5, enemy.width, 3);
                this.ctx.fillStyle = '#10b981';
                this.ctx.fillRect(enemy.x - enemy.width / 2, enemy.y - enemy.height / 2 - 5, enemy.width * healthPercent, 3);
            }
        });
    }
    
    drawBullets() {
        // Player bullets
        this.ctx.fillStyle = '#06b6d4';
        this.player.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x - bullet.width / 2, bullet.y, bullet.width, bullet.height);
        });
        
        // Enemy bullets
        this.ctx.fillStyle = '#ef4444';
        this.enemyBullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x - bullet.width / 2, bullet.y, bullet.width, bullet.height);
        });
    }
    
    drawPowerUps() {
        this.ctx.fillStyle = '#10b981';
        this.powerUps.forEach(powerUp => {
            this.ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '12px Arial';
            this.ctx.fillText('P', powerUp.x + 6, powerUp.y + 15);
            this.ctx.fillStyle = '#10b981';
        });
    }
    
    drawExplosions() {
        this.explosions.forEach(explosion => {
            const progress = explosion.timer / explosion.maxTimer;
            const size = explosion.size * (1 - progress);
            const alpha = 1 - progress;
            
            this.ctx.save();
            this.ctx.globalAlpha = alpha;
            
            // Draw explosion particles
            explosion.particles.forEach(particle => {
                this.ctx.fillStyle = '#fbbf24';
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
                this.ctx.fill();
            });
            
            this.ctx.restore();
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size || 2, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }
    
    drawPauseOverlay() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '48px Inter';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', this.width / 2, this.height / 2);
        this.ctx.font = '24px Inter';
        this.ctx.fillText('Press ESC to resume', this.width / 2, this.height / 2 + 50);
    }
    
    gameLoop(currentTime = 0) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }
    
    // Reset game method
    resetGame() {
        this.gameState = 'menu';
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.enemies = [];
        this.enemyBullets = [];
        this.player.bullets = [];
        this.explosions = [];
        this.powerUps = [];
        this.particles = [];
        this.screenShake = 0;
        this.flashEffect = 0;
        this.createEnemyFormation();
    }
    
    // Game over callback
    onGameOver() {
        // This will be set by the main.js file
    }
}

// Game initialization is now handled by main.js
// This prevents conflicts with multiple initializations
