const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const questionContainer = document.getElementById("question-container");
const successContainer = document.getElementById("success-container");
const container = document.querySelector(".container");

// Sound effect (optional)
// const successSound = new Audio('path_to_sound.mp3');

// "No" button runs away — always stays fully visible on screen
let movedToBody = false;

function moveButton() {
  // Move button to body on first hover so it escapes container's stacking context
  if (!movedToBody) {
    document.body.appendChild(noBtn);
    movedToBody = true;
  }

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;
  const padding = 10;

  // Calculate safe bounds
  const minX = padding;
  const minY = padding;
  const maxX = window.innerWidth - btnWidth - padding;
  const maxY = window.innerHeight - btnHeight - padding;

  // Generate random position within safe bounds
  let randomX = Math.floor(Math.random() * (maxX - minX)) + minX;
  let randomY = Math.floor(Math.random() * (maxY - minY)) + minY;

  // Clamp to guarantee it stays on screen
  randomX = Math.max(minX, Math.min(randomX, maxX));
  randomY = Math.max(minY, Math.min(randomY, maxY));

  noBtn.style.position = "fixed";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
}

// Mouseover for desktop — moves instantly so it can't be clicked
noBtn.addEventListener("mouseover", moveButton);

// Touch for mobile
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveButton();
});

// "Yes" button click
yesBtn.addEventListener("click", () => {
  // Hide question
  questionContainer.style.display = "none";
  // Hide the No button (it's now on body)
  noBtn.style.display = "none";

  // Show success
  successContainer.classList.remove("hidden");

  // Animate the love note sliding up from below
  const loveNote = document.querySelector(".love-note");
  setTimeout(() => {
    loveNote.classList.add("animate-in");
  }, 400);

  // Confetti / Hearts explosion
  createHearts();

  // Love blast animation from center
  createLoveBlast();

  // Optional: Trigger a specific animation on the 3D heart if needed
  // It's already animating via CSS keyframes
});

// Love Blast Animation - exploding hearts from center
function createLoveBlast() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const colors = [
    "#ff4d6d",
    "#ff758f",
    "#c9184a",
    "#ffb3c1",
    "#ff6b9d",
    "#e91e63",
    "#ff1744",
  ];

  // Adjust for mobile screens
  const isMobile = window.innerWidth <= 480;
  const isTablet = window.innerWidth <= 768 && window.innerWidth > 480;

  const heartCount = isMobile ? 25 : isTablet ? 32 : 40;
  const sparkleCount = isMobile ? 18 : isTablet ? 24 : 30;
  const baseDistance = isMobile ? 80 : isTablet ? 120 : 150;
  const maxExtraDistance = isMobile ? 150 : isTablet ? 220 : 300;
  const baseSize = isMobile ? 10 : isTablet ? 12 : 15;
  const sizeVariation = isMobile ? 12 : isTablet ? 15 : 20;

  // Create blast hearts
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("blast-heart");

      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const angle =
        (Math.PI * 2 * i) / heartCount + (Math.random() - 0.5) * 0.5;
      const distance = baseDistance + Math.random() * maxExtraDistance;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const duration = 0.8 + Math.random() * 0.6;
      const size = baseSize + Math.random() * sizeVariation;

      heart.style.setProperty("--c", randomColor);
      heart.style.setProperty("--tx", `${tx}px`);
      heart.style.setProperty("--ty", `${ty}px`);
      heart.style.setProperty("--duration", `${duration}s`);
      heart.style.left = `${centerX}px`;
      heart.style.top = `${centerY}px`;
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;

      // Update pseudo-element sizes via CSS variables
      heart.style.setProperty("--size", `${size}px`);

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), duration * 1000 + 100);
    }, i * 30);
  }

  // Create sparkles
  const sparkleBaseDistance = isMobile ? 60 : isTablet ? 80 : 100;
  const sparkleMaxExtra = isMobile ? 120 : isTablet ? 180 : 250;

  for (let i = 0; i < sparkleCount; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");

      const angle = Math.random() * Math.PI * 2;
      const distance = sparkleBaseDistance + Math.random() * sparkleMaxExtra;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const duration = 0.5 + Math.random() * 0.5;

      sparkle.style.setProperty("--tx", `${tx}px`);
      sparkle.style.setProperty("--ty", `${ty}px`);
      sparkle.style.setProperty("--duration", `${duration}s`);
      sparkle.style.left = `${centerX}px`;
      sparkle.style.top = `${centerY}px`;

      document.body.appendChild(sparkle);

      setTimeout(() => sparkle.remove(), duration * 1000 + 100);
    }, i * 20);
  }

  // Secondary wave of hearts after a short delay
  const secondWaveCount = isMobile ? 12 : isTablet ? 16 : 20;
  const secondWaveBaseDistance = isMobile ? 100 : isTablet ? 150 : 200;
  const secondWaveMaxExtra = isMobile ? 200 : isTablet ? 300 : 400;

  setTimeout(() => {
    for (let i = 0; i < secondWaveCount; i++) {
      setTimeout(() => {
        const heart = document.createElement("div");
        heart.classList.add("blast-heart");

        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const angle = Math.random() * Math.PI * 2;
        const distance =
          secondWaveBaseDistance + Math.random() * secondWaveMaxExtra;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const duration = 1 + Math.random() * 0.5;

        heart.style.setProperty("--c", randomColor);
        heart.style.setProperty("--tx", `${tx}px`);
        heart.style.setProperty("--ty", `${ty}px`);
        heart.style.setProperty("--duration", `${duration}s`);
        heart.style.left = `${centerX}px`;
        heart.style.top = `${centerY}px`;

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), duration * 1000 + 100);
      }, i * 50);
    }
  }, 300);
}

// Floating hearts logic
function createHearts() {
  const heartCount = 30;
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");

      // Random colors including new palette
      const colors = ["#ff4d6d", "#ff758f", "#c9184a", "#ffb3c1", "#f8f9fa"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      heart.style.setProperty("--c", randomColor);

      heart.style.left = Math.random() * 100 + "vw";
      // Start from bottom
      heart.style.top = "100vh";

      // Randomize animation duration
      const duration = Math.random() * 3 + 2;
      heart.style.animationDuration = duration + "s";

      document.querySelector(".background-effects").appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, duration * 1000);
    }, i * 150);
  }
}

// Continuously spawn hearts for background ambience
setInterval(() => {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  const colors = ["#ff4d6d", "#ff758f", "#ffccd5"]; // softer colors for background
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  heart.style.setProperty("--c", randomColor);

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.animationDuration = Math.random() * 5 + 5 + "s"; // Slower background hearts

  document.querySelector(".background-effects").appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}, 800);
