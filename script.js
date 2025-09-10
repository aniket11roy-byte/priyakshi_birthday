const overlay = document.getElementById('multi-step-overlay');
const steps = Array.from(document.querySelectorAll('.step'));

const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');
const stepNo = document.getElementById('step-no');

const mainContent = document.getElementById('main-content');

const btnReadyYes = document.getElementById('btn-ready-yes');
const btnReadyNo = document.getElementById('btn-ready-no');
const btnLightOn = document.getElementById('btn-light-on');
const btnMusicYes = document.getElementById('btn-music-yes');
const btnMusicNo = document.getElementById('btn-music-no');

const audio = document.getElementById('romantic-audio');
const musicSection = document.getElementById('music-section');
const musicBtn = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');

// Function to switch visible step
function goToStep(stepToShow) {
  steps.forEach(s => s.classList.add('hidden'));
  stepToShow.classList.remove('hidden');
}

// Start at step 1
goToStep(step1);

// "Are you ready?" Yes
btnReadyYes.addEventListener('click', () => {
  goToStep(step2);
});

// "Are you ready?" No
btnReadyNo.addEventListener('click', () => {
  goToStep(stepNo);
  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 3500);
});

// Turn on the light button
btnLightOn.addEventListener('click', () => {
  // Add vibrant class to main content
  mainContent.classList.add('vibrant');
  goToStep(step3);
});

// Ask "Would you like to listen to a song?"
btnMusicYes.addEventListener('click', () => {
  // Show main content and music player
  overlay.classList.add('hidden');
  mainContent.classList.remove('hidden');
  musicSection.classList.remove('hidden');
  // Play music
  audio.play().catch(() => {
    // User may need to press play due to browser restrictions
  });
  musicIcon.textContent = '⏸️';
  isPlaying = true;
});

btnMusicNo.addEventListener('click', () => {
  overlay.classList.add('hidden');
  mainContent.classList.remove('hidden');
  musicSection.classList.add('hidden');
});

// Music play/pause toggle
let isPlaying = false;
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    musicIcon.textContent = '▶️';
  } else {
    audio.play();
    musicIcon.textContent = '⏸️';
  }
  isPlaying = !isPlaying;
});

// Heart animation code
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.top = '100vh';
  heart.style.animationDuration = `${4 + Math.random() * 2.5}s`;
  document.querySelector('.heart-bg').appendChild(heart);
  setTimeout(() => heart.remove(), 5500);
}
setInterval(createHeart, 260);
