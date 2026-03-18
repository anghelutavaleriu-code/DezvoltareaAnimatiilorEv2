const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gravity = 0.6;
let score = 0;
let gameSpeed = 5;

let lastTime = 0;
let fps = 0;

// OBIECT DINOZAUR
let dino = {
    x: 50,
    y: 200,
    width: 40,
    height: 40,
    dy: 0,
    jumping: false,

    draw() {
        ctx.fillStyle = "green";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    },

    update() {
        this.y += this.dy;

        if (this.y < 200) {
            this.dy += gravity;
        } else {
            this.y = 200;
            this.jumping = false;
        }
    },

    jump() {
        if (!this.jumping) {
            this.dy = -12;
            this.jumping = true;
        }
    }
};

// OBSTACOL
let obstacles = [];

function createObstacle() {
    obstacles.push({
        x: canvas.width,
        y: 200,
        width: 20,
        height: 40
    });
}

// GENERARE OBSTACOLE CU setTimeout
function spawnObstacle() {
    createObstacle();
    setTimeout(spawnObstacle, 1500 + Math.random() * 2000);
}

spawnObstacle();

// CONTROL
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        dino.jump();
    }
});

// DETECȚIE COLIZIUNE
function collision(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

// LOOP ANIMAȚIE
function gameLoop(timestamp) {

    let delta = timestamp - lastTime;
    fps = Math.floor(1000 / delta);
    lastTime = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dino.update();
    dino.draw();

    // OBSTACOLE
    obstacles.forEach((obs, index) => {
        obs.x -= gameSpeed;

        ctx.fillStyle = "red";
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // COLIZIUNE
        if (collision(dino, obs)) {
            alert("Game Over! Scor: " + score);
            document.location.reload();
        }

        // ȘTERGERE
        if (obs.x < 0) {
            obstacles.splice(index, 1);
            score++;
        }
    });

    document.getElementById("score").innerText = "Scor: " + score;
    document.getElementById("fps").innerText = "FPS: " + fps;

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);