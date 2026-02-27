const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreEl = document.getElementById("score");
const gameOverEl = document.getElementById("gameOver");
const startScreen = document.getElementById("startScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let isAlive = false;

let scoreInterval = null;
let checkDead = null;
let cactusInterval = null;

// ===== Cactus =====
let cactusPosition = -60;
let cactusSpeed = 4;
let speedIncrease = 0.002;

// ================= NHẢY =================
function jump() {
  if (!isAlive) return;
  if (dino.classList.contains("jump")) return;

  dino.classList.add("jump");
  setTimeout(() => dino.classList.remove("jump"), 600);
}

document.addEventListener("keydown", e => {
  if (e.code === "Space") jump();
});
document.addEventListener("click", jump);

// ================= Cactus chạy =================
function startCactus() {
  clearInterval(cactusInterval);

  cactusPosition = -60;
  cactusSpeed = 4;

  cactusInterval = setInterval(() => {
    if (!isAlive) return;

    cactusPosition += cactusSpeed;
    cactus.style.right = cactusPosition + "px";

    cactusSpeed += speedIncrease;

    if (cactusPosition > 900) {
      cactusPosition = -60;
    }
  }, 16); // ~60 FPS
}

// ================= START GAME =================
function startGame() {
  // reset toàn bộ interval
  clearInterval(scoreInterval);
  clearInterval(checkDead);
  clearInterval(cactusInterval);

  score = 0;
  isAlive = true;

  scoreEl.innerText = "Score: 0";
  gameOverEl.style.display = "none";
  startScreen.style.display = "none";

  startCactus();

  scoreInterval = setInterval(() => {
    if (isAlive) {
      score++;
      scoreEl.innerText = "Score: " + score;
    }
  }, 100);

  checkDead = setInterval(() => {
    const dinoBottom = parseInt(getComputedStyle(dino).bottom);

    if (
      cactusPosition > 740 &&
      cactusPosition < 780 &&
      dinoBottom < 30
    ) {
      gameOver();
    }
  }, 10);
}

// ================= GAME OVER =================
function gameOver() {
  if (!isAlive) return;

  isAlive = false;

  clearInterval(scoreInterval);
  clearInterval(checkDead);
  clearInterval(cactusInterval);

  gameOverEl.style.display = "flex";
}

// ================= BUTTON =================
startBtn.onclick = startGame;
restartBtn.onclick = startGame;


