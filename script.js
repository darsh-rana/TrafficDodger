const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const levelElement = document.getElementById('level');
const gameOverElement = document.getElementById('game-over');
const restartBtn = document.getElementById('restart-btn');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

let player = {
    x: canvasWidth / 2 - 25,
    y: canvasHeight - 60,
    width: 50,
    height: 40,
    speed: 5
};

let obstacles = [];
let powerUps = [];
let score = 0;
let highScore = localStorage.getItem('trafficDodgeHighScore') || 0;
let level = 1;
let gameRunning = true;
let keys = {};

highScoreElement.textContent = `High Score: ${highScore}`;
levelElement.textContent = `Level: ${level}`;

document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

restartBtn.addEventListener('click', restartGame);

function createObstacle() {
    const obstacle = {
        x: Math.random() * (canvasWidth - 50),
        y: -50,
        width: 50,
        height: 40,
        speed: 3 + level * 0.5
    };
    obstacles.push(obstacle);
}

function createPowerUp() {
    const powerUp = {
        x: Math.random() * (canvasWidth - 30),
        y: -30,
        width: 30,
        height: 30,
        speed: 2 + level * 0.3,
        type: Math.random() < 0.5 ? 'points' : 'speed'
    };
    powerUps.push(powerUp);
}

function update() {
    if (!gameRunning) return;

    // Move player
    if (keys['ArrowLeft'] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] && player.x < canvasWidth - player.width) {
        player.x += player.speed;
    }

    // Move obstacles
    obstacles.forEach(obstacle => {
        obstacle.y += obstacle.speed;
    });

    // Move power-ups
    powerUps.forEach(powerUp => {
        powerUp.y += powerUp.speed;
    });

    // Remove off-screen obstacles and increase score
    obstacles = obstacles.filter(obstacle => {
        if (obstacle.y > canvasHeight) {
            score++;
            scoreElement.textContent = `Score: ${score}`;
            // Check for level up
            if (score % 10 === 0) {
                level++;
                levelElement.textContent = `Level: ${level}`;
            }
            return false;
        }
        return true;
    });

    // Remove off-screen power-ups
    powerUps = powerUps.filter(powerUp => powerUp.y <= canvasHeight);

    // Check collisions with obstacles
    obstacles.forEach(obstacle => {
        if (player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y) {
            gameOver();
        }
    });

    // Check collisions with power-ups
    powerUps.forEach((powerUp, index) => {
        if (player.x < powerUp.x + powerUp.width &&
            player.x + player.width > powerUp.x &&
            player.y < powerUp.y + powerUp.height &&
            player.y + player.height > powerUp.y) {
            if (powerUp.type === 'points') {
                score += 5;
                scoreElement.textContent = `Score: ${score}`;
            } else if (powerUp.type === 'speed') {
                player.speed += 1;
                setTimeout(() => player.speed -= 1, 5000); // Temporary boost
            }
            powerUps.splice(index, 1);
        }
    });

    // Spawn new obstacles
    if (Math.random() < 0.02 + level * 0.005) {
        createObstacle();
    }

    // Spawn power-ups occasionally
    if (Math.random() < 0.005) {
        createPowerUp();
    }
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw road lines
    ctx.strokeStyle = '#fff';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(canvasWidth / 2, 0);
    ctx.lineTo(canvasWidth / 2, canvasHeight);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw player
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw obstacles
    ctx.fillStyle = '#ff0000';
    obstacles.forEach(obstacle => {
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });

    // Draw power-ups
    powerUps.forEach(powerUp => {
        ctx.fillStyle = powerUp.type === 'points' ? '#ffff00' : '#00ffff';
        ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
    });
}

function gameLoop() {
    update();
    draw();
    if (gameRunning) {
        requestAnimationFrame(gameLoop);
    }
}

function gameOver() {
    gameRunning = false;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('trafficDodgeHighScore', highScore);
        highScoreElement.textContent = `High Score: ${highScore}`;
    }
    gameOverElement.style.display = 'block';
}

function restartGame() {
    player.x = canvasWidth / 2 - 25;
    player.speed = 5;
    obstacles = [];
    powerUps = [];
    score = 0;
    level = 1;
    scoreElement.textContent = `Score: ${score}`;
    levelElement.textContent = `Level: ${level}`;
    gameOverElement.style.display = 'none';
    gameRunning = true;
    gameLoop();
}

// Start the game
gameLoop();