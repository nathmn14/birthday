const wishes = [
  "Que ton sourire illumine cette nouvelle annee.",
  "Que chaque reve trouve son chemin jusqu'a toi, Padith.",
  "Que la joie, la paix et la reussite t'accompagnent chaque jour.",
  "Que cette annee t'offre de belles surprises et des moments inoubliables.",
  "Que ton coeur reste leger, confiant et rempli d'espoir."
];

const birthdayVideoUrl = "https://youtu.be/zwFIM7pt9Aw?si=aXmdo1gzkwKp_tpc";
const wishText = document.getElementById("wishText");
const wishBar = document.getElementById("wishBar");
const celebrateButton = document.getElementById("celebrateButton");
const confettiLayer = document.getElementById("confettiLayer");
const sparkLayer = document.getElementById("sparkLayer");

let wishIndex = 0;
let confettiIntervalId = null;

function cycleWish() {
  wishText.classList.add("is-switching");

  window.setTimeout(() => {
    wishIndex = (wishIndex + 1) % wishes.length;
    wishText.textContent = wishes[wishIndex];
    wishText.classList.remove("is-switching");
    restartProgress();
  }, 420);
}

function restartProgress() {
  wishBar.classList.remove("is-animating");
  void wishBar.offsetWidth;
  wishBar.classList.add("is-animating");
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createConfettiPiece() {
  const piece = document.createElement("span");
  const shapes = ["square", "ribbon", "square"];
  const colors = ["#ff7f6e", "#ffcf66", "#7de7d6", "#ff8cb1", "#fff3d2"];
  const duration = randomBetween(4.5, 8.4);
  const left = randomBetween(0, 100);
  const drift = `${randomBetween(-180, 180)}px`;
  const spin = `${randomBetween(240, 720)}deg`;

  piece.className = `confetti ${shapes[Math.floor(Math.random() * shapes.length)]}`;
  piece.style.left = `${left}%`;
  piece.style.background = colors[Math.floor(Math.random() * colors.length)];
  piece.style.animationDuration = `${duration}s`;
  piece.style.setProperty("--drift", drift);
  piece.style.setProperty("--spin", spin);

  confettiLayer.appendChild(piece);

  window.setTimeout(() => {
    piece.remove();
  }, duration * 1000);
}

function launchConfettiBurst(count = 60) {
  for (let index = 0; index < count; index += 1) {
    window.setTimeout(createConfettiPiece, index * 45);
  }
}

function createSparkBurst(originX, originY) {
  for (let index = 0; index < 18; index += 1) {
    const spark = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 18;
    const distance = randomBetween(40, 150);

    spark.className = "spark";
    spark.style.left = `${originX}px`;
    spark.style.top = `${originY}px`;
    spark.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    sparkLayer.appendChild(spark);

    window.setTimeout(() => {
      spark.remove();
    }, 1200);
  }
}

function startAmbientCelebration() {
  if (confettiIntervalId !== null) {
    return;
  }

  confettiIntervalId = window.setInterval(() => {
    launchConfettiBurst(18);
  }, 3200);
}

celebrateButton.addEventListener("click", () => {
  window.location.href = birthdayVideoUrl;
});

window.setInterval(cycleWish, 4600);

restartProgress();
launchConfettiBurst(42);
startAmbientCelebration();
