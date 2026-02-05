const openSound = new Audio("sonido/sonido_sobre.mp3");
const noSound = new Audio("sonido/no.mp3");
const yesSound = new Audio("sonido/si.mp3");
// Para que se puedan reproducir varias veces seguidas sin bug
openSound.preload = "auto";
noSound.preload = "auto";
yesSound.preload = "auto";
const envelopeScreen = document.getElementById("envelopeScreen");
const envelopeImg = document.querySelector(".envelope-img");
const openBtn = document.getElementById("openBtn");
const card = document.getElementById("card");
const finalScreen = document.getElementById("finalScreen");
const buttons = document.getElementById("buttons");

openBtn.addEventListener("click", () => {
// 🔊 sonido al abrir
  openSound.currentTime = 0;
  openSound.play();
    // Cambiar imagen del sobre a abierto
  envelopeImg.src = "img/sobre_abierto.png";
envelopeImg.classList.add("envelope-open");

  // Lanzar corazones después de que "se abre"
  setTimeout(() => {
    burstHearts();
  }, 300);

  // Mostrar tarjeta después de la animación
  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    card.classList.remove("hidden");
  }, 1400);
});


const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let yesScale = 1;

const noMessages = [
  "No 🥀",
  "¿Segura?",
  "¿De verdad no?",
  "Me voy a poner triste si dices que no",
  "Arre pues 💔"
];

let noCount = 0;

noBtn.addEventListener("mouseenter", () => {
    // 🔊 sonido cuando intenta decir no
  noSound.currentTime = 0;
  noSound.play();
  const container = document.querySelector(".buttons");
  const containerRect = container.getBoundingClientRect();

  const maxX = containerRect.width - noBtn.offsetWidth;
  const maxY = containerRect.height - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";

  // Cambiar texto del botón "No"
  if (noCount < noMessages.length) {
    noBtn.textContent = noMessages[noCount];
  }

  // Estados visuales del botón "Sí" por etapa
  if (noCount === 0) {
    yesBtn.style.transform = "scale(1.2)";
  } else if (noCount === 1) {
    yesBtn.style.transform = "scale(1.5)";
  } else if (noCount === 2) {
    yesBtn.style.transform = "scale(1.9)";
  } else if (noCount === 3) {
    yesBtn.style.transform = "scale(2.4)";
  } else if (noCount >= 4) {
    // Estado final: el Sí cubre la pantalla
    yesBtn.style.position = "fixed";
    yesBtn.style.top = "0";
    yesBtn.style.left = "0";
    yesBtn.style.transform = "none";
    yesBtn.style.width = "100vw";
    yesBtn.style.height = "100vh";
    yesBtn.style.fontSize = "36px";
    yesBtn.style.borderRadius = "0";
    yesBtn.style.zIndex = "9999";
  }

  noCount++;
});

yesBtn.addEventListener("click", () => {
      // 🔊 sonido final bonito
  yesSound.currentTime = 0;
  yesSound.play();
  message.classList.remove("hidden");
    card.classList.add("hidden");
  finalScreen.classList.remove("hidden");
  // Opcional: ocultar botones después del sí
  document.querySelector(".buttons").style.display = "none";
});

const heartsContainer = document.getElementById("hearts-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";

  const size = Math.random() * 20 + 10; // tamaño random
  heart.style.fontSize = size + "px";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

// crear corazones constantemente
setInterval(createHeart, 400);

const burstContainer = document.getElementById("burst-container");

function burstHearts() {
  for (let i = 0; i < 17; i++) {
    const heart = document.createElement("div");
    heart.classList.add("burst-heart");
    heart.textContent = "💖";

    const size = Math.random() * 28 + 19;
    heart.style.fontSize = size + "px";

    // Menos amontonados y más naturales
    const x = (Math.random() - 0.5) * 300 + "px";
    const y = -Math.random() * 250 + "px"; // siempre hacia arriba

    heart.style.setProperty("--x", x);
    heart.style.setProperty("--y", y);

    burstContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1800);
  }
}


