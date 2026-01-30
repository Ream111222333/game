// ================= CANVAS SETUP =================
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const LANE_COUNT = 4;
let laneWidth;

// ================= RESIZE =================
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.width = canvas.width + 'px';
    canvas.style.height = canvas.height + 'px';

    laneWidth = canvas.width / LANE_COUNT;

    // Update player if it exists
    if (player) {
        player.width = laneWidth * 0.7;
        player.height = laneWidth * 1.1; // keep aspect ratio
        player.y = canvas.height - 140;
        player.x = getLaneX(player.targetLane);
        player.targetLane = Math.floor(LANE_COUNT / 2);
    }
}

window.addEventListener('resize', resizeCanvas);

// ================= UI ELEMENTS =================
const distanceEl     = document.getElementById('distance');
const scoreEl        = document.getElementById('score');
const highscoreEl    = document.getElementById('highscore');
const speedEl        = document.getElementById('speed');
const levelEl        = document.getElementById('level');
const startScreen    = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const finalDistanceEl = document.getElementById('final-distance');
const finalScoreEl   = document.getElementById('final-score');
const finalSpeedEl   = document.getElementById('final-speed');
const startBtn       = document.getElementById('start-button');
const restartBtn     = document.getElementById('restart-button');

// ================= GAME STATE =================
let gameState = 'start';
let score = 0;
let distance = 0;
let highscore = localStorage.getItem('highwayRaceProHigh') || 0;
highscoreEl.textContent = Math.floor(highscore);
let level = 1;
let frameCount = 0;

const baseSpeed = 4;
let gameSpeed = baseSpeed;
let maxSpeed = 120;

// ================= LANE HELPERS =================
const getLaneX = (lane) => lane * laneWidth + laneWidth / 2;

// ================= PLAYER =================
let player = null;

// ================= OBJECTS =================
let enemies = [];
let particles = [];

// ================= INPUT =================
const keys = {};
document.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
});
document.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});

// Touch (simple left/right for now – you can expand later)
let touchStartX = 0;
canvas.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
});
canvas.addEventListener('touchend', e => {
    if (gameState !== 'playing') return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 60) {
        if (dx < 0 && player.targetLane < LANE_COUNT - 1) player.targetLane++;
        if (dx > 0 && player.targetLane > 0) player.targetLane--;
    }
});

// ================= COLLISION =================
function checkCollision(a, b) {
    return !(
        a.x + a.width / 2 < b.x - b.width / 2 ||
        a.x - a.width / 2 > b.x + b.width / 2 ||
        a.y + a.height < b.y ||
        a.y > b.y + b.height
    );
}

// ================= ENEMY =================
function spawnEnemy() {
    const lane = Math.floor(Math.random() * LANE_COUNT);
    enemies.push({
        lane,
        x: getLaneX(lane),
        y: -140,
        width: laneWidth * 0.7,
        height: 110,
        speed: gameSpeed * (0.9 + Math.random() * 0.4),
        color: ['#ff4444', '#ff8800', '#cc00ff', '#00ccff'][lane % 4]
    });
}

// ================= PARTICLES =================
function createExplosion(x, y) {
    for (let i = 0; i < 12; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8 - 2,
            life: 1
        });
    }
}

function updateParticles() {
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // gravity
        p.life -= 0.025;
    });
}

// ================= UPDATE =================
function update() {
    if (gameState !== 'playing' || !player) return;

    frameCount++;

    // Smooth lane movement
    player.x += (getLaneX(player.targetLane) - player.x) * 0.18;

    // Progress
    distance += gameSpeed * 0.035;
    score += Math.floor(gameSpeed * 1.2);

    distanceEl.textContent = Math.floor(distance);
    scoreEl.textContent = score;

    // Difficulty ramp
    if (frameCount % 180 === 0) {
        gameSpeed += 0.6;
        maxSpeed = Math.round(120 + (gameSpeed - baseSpeed) * 45);
        speedEl.textContent = maxSpeed;
        level = Math.floor(gameSpeed / 3) + 1;
        if (levelEl) levelEl.textContent = level;
    }

    // Spawn enemies more frequently as level increases
    if (frameCount % Math.max(30, 140 - level * 8) === 0) {
        spawnEnemy();
    }

    // Keyboard lane change
    if (keys['arrowleft'] || keys['a']) {
        if (player.targetLane > 0) player.targetLane--;
        keys['arrowleft'] = keys['a'] = false;
    }
    if (keys['arrowright'] || keys['d']) {
        if (player.targetLane < LANE_COUNT - 1) player.targetLane++;
        keys['arrowright'] = keys['d'] = false;
    }

    // Move & check enemies
    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.y += e.speed;

        if (checkCollision(player, e)) {
            createExplosion(player.x, player.y + player.height / 2);
            gameState = 'over';
            endGame();
            return;
        }

        if (e.y > canvas.height + 100) {
            enemies.splice(i, 1);
            score += 30;
        }
    }

    updateParticles();
}

// ================= DRAW =================
function drawRoad() {
    // Background sky/gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0f1a3a');
    grad.addColorStop(1, '#1a2a4a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Road surface
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Lane lines
    ctx.strokeStyle = '#ffdd44';
    ctx.lineWidth = 6;
    ctx.setLineDash([30, 50]);
    for (let i = 1; i < LANE_COUNT; i++) {
        const x = i * laneWidth;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    ctx.setLineDash([]);
}

function drawCar(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - w/2, y, w, h);

    // simple window
    ctx.fillStyle = color === '#00ffcc' ? '#aaffff' : '#222';
    ctx.fillRect(x - w*0.3, y + h*0.2, w*0.6, h*0.35);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRoad();

    enemies.forEach(e => drawCar(e.x, e.y, e.width, e.height, e.color));
    if (player) drawCar(player.x, player.y, player.width, player.height, '#00ffcc');

    particles.forEach(p => {
        ctx.fillStyle = `rgba(255, 180, 60, ${p.life})`;
        ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
    });
}

// ================= GAME FLOW =================
function startGame() {
    gameState = 'playing';
    enemies = [];
    particles = [];
    score = 0;
    distance = 0;
    frameCount = 0;
    gameSpeed = baseSpeed;
    level = 1;

    resizeCanvas(); // ensure correct sizes

    player = {
        lane: Math.floor(LANE_COUNT / 2),
        targetLane: Math.floor(LANE_COUNT / 2),
        x: getLaneX(Math.floor(LANE_COUNT / 2)),
        y: canvas.height - 140,
        width: laneWidth * 0.7,
        height: laneWidth * 1.1
    };

    distanceEl.textContent = '0';
    scoreEl.textContent = '0';
    speedEl.textContent = '120';
    if (levelEl) levelEl.textContent = '1';

    startScreen.style.display = 'none';
    gameOverScreen.style.display = 'none';
}

function endGame() {
    gameState = 'over';

    if (distance > highscore) {
        highscore = distance;
        localStorage.setItem('highwayRaceProHigh', highscore);
        highscoreEl.textContent = Math.floor(highscore);
    }

    finalDistanceEl.textContent = Math.floor(distance);
    finalScoreEl.textContent = score;
    if (finalSpeedEl) finalSpeedEl.textContent = maxSpeed;

    gameOverScreen.style.display = 'flex';
}

// ================= BUTTONS =================
if (startBtn) startBtn.addEventListener('click', startGame);
if (restartBtn) restartBtn.addEventListener('click', startGame);

// ================= INIT & LOOP =================
resizeCanvas(); // initial size
startScreen.style.display = 'flex'; // make sure visible at beginning

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();