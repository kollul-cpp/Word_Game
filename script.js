let secretNumber = 0;
let attempts = 0;
let minRange = 1;
let maxRange = 100;

// Screens
const welcomeScreen = document.getElementById('welcome-screen');
const loadingScreen = document.getElementById('loading-screen');
const playScreen = document.getElementById('play-screen');
const winScreen = document.getElementById('win-screen');

// Elements
const startBtn = document.getElementById('start-btn');
const guessBtn = document.getElementById('guess-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const guessInput = document.getElementById('guess-input');
const attemptCount = document.getElementById('attempt-count');
const rangeHint = document.getElementById('range-hint');
const feedbackBox = document.getElementById('feedback-box');
const guessHistory = document.getElementById('guess-history');
const finalNumber = document.getElementById('final-number');
const finalAttempts = document.getElementById('final-attempts');

function showScreen(screen) {
    [welcomeScreen, loadingScreen, playScreen, winScreen].forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function startNewGame() {
    showScreen(loadingScreen);
    
    // Computer choosing delay (1.8 seconds)
    setTimeout(() => {
        secretNumber = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
        minRange = 1;
        maxRange = 100;

        attemptCount.textContent = '0';
        rangeHint.textContent = '1 - 100';
        guessInput.value = '';
        guessHistory.innerHTML = '';
        feedbackBox.className = 'feedback neutral';
        feedbackBox.textContent = "Waiting for your first move...";

        showScreen(playScreen);
        guessInput.focus();
    }, 1800);
}

function handleGuess() {
    const guess = parseInt(guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedbackBox.className = 'feedback high';
        feedbackBox.textContent = "⚠️ Please enter a valid number between 1 and 100!";
        guessInput.value = '';
        guessInput.focus();
        return;
    }

    attempts++;
    attemptCount.textContent = attempts;

    // Add to history chips
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = guess;
    guessHistory.appendChild(chip);

    if (guess > secretNumber) {
        feedbackBox.className = 'feedback high';
        feedbackBox.textContent = `📉 Too High! Guess a LOWER number than ${guess}.`;
        if (guess - 1 < maxRange) maxRange = guess - 1;
        rangeHint.textContent = `${minRange} - ${maxRange}`;
    } else if (guess < secretNumber) {
        feedbackBox.className = 'feedback low';
        feedbackBox.textContent = `📈 Too Low! Guess a HIGHER number than ${guess}.`;
        if (guess + 1 > minRange) minRange = guess + 1;
        rangeHint.textContent = `${minRange} - ${maxRange}`;
    } else {
        finalNumber.textContent = secretNumber;
        finalAttempts.textContent = attempts;
        showScreen(winScreen);
        return;
    }

    guessInput.value = '';
    guessInput.focus();
}

// Button Click Events
startBtn.addEventListener('click', startNewGame);
playAgainBtn.addEventListener('click', startNewGame);
guessBtn.addEventListener('click', handleGuess);

// Global Enter Key Handler (Sob screen-e Enter kaj korbe)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault(); // Default form/button double trigger bondho korbe
        
        if (welcomeScreen.classList.contains('active')) {
            startNewGame();
        } else if (playScreen.classList.contains('active')) {
            handleGuess();
        } else if (winScreen.classList.contains('active')) {
            startNewGame();
        }
    }
});