const photos = [
  "photos/1.jpg",
  "photos/2.jpg",
  "photos/3.jpg",
  "photos/4.jpg",
  "photos/5.jpg"
];

const messages = [
  "Shivani Ab humari permanent booking hogyi hai ❤️",
  "Bhagwaan kare hum humesha aise hi ek dusre ke sath sath chalte rahein aur tu humesha aise hi meri jacket pakad ke mujhe baatein btati rahe 💕",
  "Bhagwaan kare hum humesha aise hi khush khush rahe 💖",
  "Humesha aise hi faltu harkate karke tumhe khush khush rakhunga 💗",
  "Hum humesha aise hi rahein, tu mere kandhe pe sir rakhke apni saari tension bhool jaye meri jaan 💘"
];

const totalBalloons = 5;
let poppedCount = 0;
let lastPopup = false;

const intro = document.getElementById("intro");
const balloonScreen = document.getElementById("balloonScreen");
const finalScreen = document.getElementById("final");

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const popupText = document.getElementById("popupText");

const counter = document.getElementById("counter");
const music = document.getElementById("bgMusic");

// ❤️ HEARTS
const heartsContainer = document.getElementById("hearts");
let heartInterval = null;
let heartSpeed = 400;

function startMagic() {
  intro.classList.remove("active");
  balloonScreen.classList.add("active");

  setHeartColor("rgba(255,105,135,0.6)");
  intensifyHearts(500);

  music.volume = 0.5;
  music.play().catch(() => {});
  startRoses();
}

function popBalloon(index) {const balloons = document.querySelectorAll(".balloon");

  // burst animation
  balloons[index].classList.add("pop");

  popupImg.style.opacity = 0;
  popupText.style.opacity = 0;

  popupImg.src = photos[index];
  popupText.innerText = messages[index];

  popup.classList.add("active");

  setTimeout(() => popupImg.style.opacity = 1, 100);
  setTimeout(() => popupText.style.opacity = 1, 600);

  poppedCount++;
  counter.innerText = `${totalBalloons - poppedCount} surprises remaining`;

  if (poppedCount === totalBalloons) {
    lastPopup = true;
  }}

function closePopup() {
  popup.classList.remove("active");

  if (lastPopup) {
    setTimeout(showFinal, 400);
  }
}

function showFinal() {
  balloonScreen.classList.remove("active");
  finalScreen.classList.add("active");

  setHeartColor("rgba(214,51,108,0.85)");
  intensifyHearts(250);
  
}

// ❤️ HEART PARTICLES
function startHearts() {
  if (heartInterval) return;
  heartInterval = setInterval(createHeart, heartSpeed);
}

function stopHearts() {
  clearInterval(heartInterval);
  heartInterval = null;
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 3 + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

function setHeartColor(color) {
  document.documentElement.style.setProperty("--heart-color", color);
}

function intensifyHearts(speed) {
  stopHearts();
  heartSpeed = speed;
  startHearts();
}
const rosesContainer = document.getElementById("roses");

function startRoses() {
  setInterval(() => {
    const rose = document.createElement("div");
    rose.classList.add("rose");
    rose.innerText = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = 5 + Math.random() * 3 + "s";
    rosesContainer.appendChild(rose);
    setTimeout(() => rose.remove(), 8000);
  }, 900);
}
const confettiContainer = document.getElementById("confetti");
let confettiInterval = null;

function startConfetti() {
  if (confettiInterval) return;

  confettiInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("confetti-heart");

    // random heart styles
    heart.innerText = Math.random() > 0.5 ? "❤️" : "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 12 + "px";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";

    confettiContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 300);
}
