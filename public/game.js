// Frontend game logic matching index.html structure
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * choices.length)];
}

function getEmoji(choice) {
    const emojis = {
        rock: '🪨',
        paper: '📄',
        scissors: '✂️'
    };
    return emojis[choice] || '';
}

function getResult(player, computer) {
    if (player === computer) return "It's a draw! 🤝";
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'You win! 🎉';
    }
    return 'Computer wins! 🤖';
}

// Called by the inline onclick in index.html
function play(playerChoice) {
    const computerChoice = getComputerChoice();

    // Update UI elements (IDs defined in index.html)
    const playerEl = document.getElementById('player');
    const computerEl = document.getElementById('computer');
    const resultEl = document.getElementById('result');

    if (playerEl) playerEl.textContent = `Your choice: ${getEmoji(playerChoice)} ${playerChoice}`;
    if (computerEl) computerEl.textContent = `Computer's choice: ${getEmoji(computerChoice)} ${computerChoice}`;
    const message = getResult(playerChoice, computerChoice);
    if (resultEl) resultEl.textContent = message;

    // Update scores
    const outcome = decideOutcome(playerChoice, computerChoice);
    updateScores(outcome);
    // play sound and animate result
    playOutcomeSound(outcome);
    flashResultElement();
}

// Also support keyboard keys for quick testing (optional)
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'r') play('rock');
    if (key === 'p') play('paper');
    if (key === 's') play('scissors');
});

// --- Score handling (localStorage for persistence across sessions) ---
const STORAGE_KEY = 'rps_scores_v1';
let scores = { you: 0, computer: 0, draws: 0 };

function loadScores() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) scores = JSON.parse(raw);
    } catch (e) {
        scores = { you: 0, computer: 0, draws: 0 };
    }
    updateScoreboard();
}

function saveScores() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch (e) {
        // ignore storage errors
    }
}

function updateScoreboard() {
    const youEl = document.getElementById('score-you');
    const compEl = document.getElementById('score-computer');
    const drawEl = document.getElementById('score-draws');
    if (youEl) youEl.textContent = `You: ${scores.you}`;
    if (compEl) compEl.textContent = `Computer: ${scores.computer}`;
    if (drawEl) drawEl.textContent = `Draws: ${scores.draws}`;
}

function decideOutcome(player, computer) {
    if (player === computer) return 'draw';
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) return 'you';
    return 'computer';
}

function updateScores(outcome) {
    if (outcome === 'you') scores.you += 1;
    else if (outcome === 'computer') scores.computer += 1;
    else scores.draws += 1;
    saveScores();
    updateScoreboard();
}

function resetScore() {
    scores = { you: 0, computer: 0, draws: 0 };
    saveScores();
    updateScoreboard();
}

function playAgain() {
    // Reset the UI to initial state (keep score)
    const playerEl = document.getElementById('player');
    const computerEl = document.getElementById('computer');
    const resultEl = document.getElementById('result');
    if (playerEl) playerEl.textContent = 'Your choice: -';
    if (computerEl) computerEl.textContent = "Computer's choice: -";
    if (resultEl) resultEl.textContent = 'Choose your weapon!';
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadScores);
} else {
    loadScores();
}

// --- Simple sound effects using Web Audio API ---
const audioCtx = (typeof window !== 'undefined' && window.AudioContext) ? new AudioContext() : null;
function playTone(freq, duration = 0.12, type = 'sine') {
    if (!audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    g.gain.setValueAtTime(0.001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.01);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    setTimeout(() => {
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.02);
        setTimeout(() => o.stop(), 50);
    }, duration * 1000);
}

function playOutcomeSound(outcome) {
    // outcome: 'you' | 'computer' | 'draw'
    try {
        if (outcome === 'you') {
            playTone(880, 0.14, 'sine'); // higher tone for win
        } else if (outcome === 'computer') {
            playTone(220, 0.18, 'sawtooth'); // lower tone for lose
        } else {
            playTone(440, 0.12, 'triangle'); // neutral for draw
        }
    } catch (e) {
        // ignore audio errors
    }
}

// Enhance result UI with a brief animation when showing outcome
function flashResultElement() {
    const resultEl = document.getElementById('result');
    if (!resultEl) return;
    resultEl.classList.remove('pulse');
    // trigger reflow to restart animation
    void resultEl.offsetWidth;
    resultEl.classList.add('pulse');
}