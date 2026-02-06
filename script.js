const music = document.getElementById('bg-music');
const phraseElement = document.getElementById('love-phrase');
const typeWriterElement = document.getElementById('typewriter-text');
const cube = document.getElementById('cube');

// --- 1. GESTIÓN DE INTERACCIÓN (MOUSE Y TÁCTIL) ---
let isDragging = false;
let startX, startY;
let currentX = -20; // Ángulo inicial X
let currentY = 20;  // Ángulo inicial Y

// Eventos para Mouse (PC)
document.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    cube.style.animation = 'none'; // Pausar giro automático al tocar
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    rotateCube(deltaX, deltaY);
    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    cube.style.animation = 'giro 20s infinite linear'; // Reanudar giro
});

// Eventos para Táctil (Celular)
document.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    cube.style.animation = 'none';
});

document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    const deltaY = e.touches[0].clientY - startY;
    rotateCube(deltaX, deltaY);
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener('touchend', () => {
    isDragging = false;
    cube.style.animation = 'giro 20s infinite linear';
});

function rotateCube(dx, dy) {
    currentY += dx * 0.5;
    currentX -= dy * 0.5;
    cube.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
}

// --- 2. INICIO Y MÚSICA ---
function startExperience() {
    document.getElementById('welcome-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('welcome-screen').style.display = 'none';
    }, 1000);
    music.volume = 0.5;
    music.play().catch(e => console.log("Audio bloqueado inicialmente"));
}

function toggleMusic() {
    if (music.paused) music.play();
    else music.pause();
}

// --- 3. FRASES Y TEXTOS ---
const phrases = [
    "Eres mi universo entero 🌌",
    "Tu sonrisa es mi paz ☀️",
    "Contigo todo es magia ✨",
    "Te elijo mil veces más ❤️",
    "Juntos hasta el infinito 🚀"
];
let phraseIndex = 0;

setInterval(() => {
    phraseElement.style.opacity = 0;
    setTimeout(() => {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        phraseElement.innerText = phrases[phraseIndex];
        phraseElement.style.opacity = 1;
    }, 1000);
}, 4000);

// --- 4. CARTA FINAL ---
const letterText = "Paula, amor mío... \n\nCada foto en este cubo es un recuerdo que guardo en el corazón. Gracias por llenar mis días de alegría y por ser mi compañera de vida. \n\nTe amo hoy y siempre.";
let i = 0;

function typeWriter() {
    if (i < letterText.length) {
        typeWriterElement.innerHTML += letterText.charAt(i) === '\n' ? '<br>' : letterText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

function showSurprise() {
    document.getElementById('overlay').style.display = 'flex';
    typeWriterElement.innerHTML = "";
    i = 0;
    typeWriter();
}

function closeSurprise() {
    document.getElementById('overlay').style.display = 'none';
}

// --- 5. CORAZONES ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.fontSize = Math.random() * 20 + 10 + "px"; // Tamaños variados
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);