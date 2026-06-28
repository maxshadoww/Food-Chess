// Modern Minimalist Chess Pieces SVG Dictionary: White=Marshmallows, Black=Nutella Jars
const PIECE_SVGS = {
  wp: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
    </defs>
    <path d="M12 18 C12 13, 33 13, 33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="3" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <circle cx="19" cy="24" r="1.5" fill="#5c4d42"/>
    <circle cx="26" cy="24" r="1.5" fill="#5c4d42"/>
    <path d="M21 27 Q22.5 29 24 27" stroke="#5c4d42" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  </svg>`,
  wn: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
    </defs>
    <path d="M14 14 Q12 7 17 11 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <path d="M31 14 Q33 7 28 11 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <path d="M12 18 C12 13, 33 13, 33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="3" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <path d="M18 23 C16 26 18 30 22.5 30 C27 30 29 26 27 23" fill="none" stroke="#5c4d42" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="18" cy="20" r="1.5" fill="#5c4d42"/>
    <circle cx="27" cy="20" r="1.5" fill="#5c4d42"/>
  </svg>`,
  wb: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
    </defs>
    <path d="M12 18 C12 13, 33 13, 33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="3" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <path d="M22.5 15 L22.5 21 M19.5 17.5 L25.5 17.5" stroke="#c2b0a3" stroke-width="1.5"/>
    <path d="M22.5 22 L22.5 30 M19.5 25 L25.5 25" stroke="#5c4d42" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  wr: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
    </defs>
    <path d="M12 18 L12 14 L16 14 L16 18 L20 18 L20 14 L25 14 L25 18 L29 18 L29 14 L33 14 L33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="2" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <path d="M15 24 L30 24 M22.5 24 L22.5 32 M17 28 L17 32 M28 28 L28 32" stroke="#5c4d42" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  wq: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
      <linearGradient id="gold-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe066"/>
        <stop offset="100%" stop-color="#f5a623"/>
      </linearGradient>
    </defs>
    <path d="M12 18 C12 13, 33 13, 33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="3" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <path d="M17 17 L19 12 L22.5 15 L26 12 L28 17 Z" fill="url(#gold-grad)" stroke="#d58300" stroke-width="1" stroke-linejoin="round"/>
    <circle cx="19" cy="11.5" r="0.8" fill="#ffe066" stroke="#d58300" stroke-width="0.5"/>
    <circle cx="22.5" cy="14.5" r="0.8" fill="#ffe066" stroke="#d58300" stroke-width="0.5"/>
    <circle cx="26" cy="11.5" r="0.8" fill="#ffe066" stroke="#d58300" stroke-width="0.5"/>
    <path d="M18 28 L20 23 L22.5 25.5 L25 23 L27 28 Z" fill="#5c4d42"/>
  </svg>`,
  wk: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="marsh-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f2e2d9"/>
      </linearGradient>
      <linearGradient id="gold-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe066"/>
        <stop offset="100%" stop-color="#f5a623"/>
      </linearGradient>
    </defs>
    <path d="M12 18 C12 13, 33 13, 33 18 L33 32 C33 37, 12 37, 12 32 Z" fill="url(#marsh-grad)" stroke="#c2b0a3" stroke-width="1.5"/>
    <ellipse cx="22.5" cy="18" rx="10.5" ry="3" fill="#ffffff" stroke="#c2b0a3" stroke-width="1"/>
    <g transform="translate(0, -2)">
      <path d="M15 17 L17 9 L22.5 13 L28 9 L30 17 Z" fill="url(#gold-grad)" stroke="#d58300" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M22.5 7 L22.5 11 M20.5 9 L24.5 9" stroke="#d58300" stroke-width="1"/>
      <circle cx="17" cy="8.5" r="1" fill="#ffe066" stroke="#d58300" stroke-width="0.5"/>
      <circle cx="28" cy="8.5" r="1" fill="#ffe066" stroke="#d58300" stroke-width="0.5"/>
    </g>
    <path d="M18 28 L20 23 L22.5 25.5 L25 23 L27 28 Z" fill="#5c4d42"/>
    <path d="M22.5 22 L22.5 20 M21.5 21 L23.5 21" stroke="#5c4d42" stroke-width="1.2"/>
  </svg>`,
  
  bp: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
    </defs>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 11 L30 11 L30 16 L15 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="11" rx="7.5" ry="1.5" fill="#ffffff" stroke="#9ca3af" stroke-width="0.8"/>
    <rect x="13" y="21" width="19" height="11" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="28" font-family="'Outfit', sans-serif" font-weight="900" font-size="5.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
  </svg>`,
  bn: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
    </defs>
    <path d="M16 12 Q14 6 18 10 Z M29 12 Q31 6 27 10 Z" fill="#5c2e0b" stroke="#2b1201" stroke-width="0.8"/>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 11 L30 11 L30 16 L15 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="11" rx="7.5" ry="1.5" fill="#ffffff" stroke="#9ca3af" stroke-width="0.8"/>
    <rect x="13" y="21" width="19" height="11" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="28" font-family="'Outfit', sans-serif" font-weight="900" font-size="5.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
  </svg>`,
  bb: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
    </defs>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 11 L30 11 L30 16 L15 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="11" rx="7.5" ry="1.5" fill="#ffffff" stroke="#9ca3af" stroke-width="0.8"/>
    <path d="M22.5 13 L22.5 15 M21.5 14 L23.5 14" stroke="#9ca3af" stroke-width="1"/>
    <rect x="13" y="21" width="19" height="13" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="26" font-family="'Outfit', sans-serif" font-weight="900" font-size="4.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
    <path d="M22.5 28 L22.5 32 M21 29.5 L24 29.5" stroke="#111827" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,
  br: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
    </defs>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 16 L15 12 L18 12 L18 16 L21 16 L21 12 L24 12 L24 16 L27 16 L27 12 L30 12 L30 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>
    <rect x="13" y="21" width="19" height="11" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="28" font-family="'Outfit', sans-serif" font-weight="900" font-size="5.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
  </svg>`,
  bq: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
      <linearGradient id="gold-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe066"/>
        <stop offset="100%" stop-color="#f5a623"/>
      </linearGradient>
    </defs>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 11 L30 11 L30 16 L15 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="11" rx="7.5" ry="1.5" fill="#ffffff" stroke="#9ca3af" stroke-width="0.8"/>
    <path d="M18 11 L20 7 L22.5 9.5 L25 7 L27 11 Z" fill="url(#gold-grad)" stroke="#d58300" stroke-width="0.8" stroke-linejoin="round"/>
    <circle cx="20" cy="6.5" r="0.5" fill="#ffe066"/>
    <circle cx="22.5" cy="9" r="0.5" fill="#ffe066"/>
    <circle cx="25" cy="6.5" r="0.5" fill="#ffe066"/>
    <rect x="13" y="21" width="19" height="11" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="28" font-family="'Outfit', sans-serif" font-weight="900" font-size="5.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
  </svg>`,
  bk: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jar-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c2e0b"/>
        <stop offset="100%" stop-color="#3d1b02"/>
      </linearGradient>
      <linearGradient id="gold-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe066"/>
        <stop offset="100%" stop-color="#f5a623"/>
      </linearGradient>
    </defs>
    <path d="M14 17 L31 17 C34 17, 34 20, 34 22 L34 35 C34 38, 11 38, 11 35 L11 22 C11 20, 11 17, 14 17 Z" fill="url(#jar-grad)" stroke="#2b1201" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 11 L30 11 L30 16 L15 16 Z" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="11" rx="7.5" ry="1.5" fill="#ffffff" stroke="#9ca3af" stroke-width="0.8"/>
    <g transform="translate(0, -3)">
      <path d="M16 14 L18 6 L22.5 10 L27 6 L29 14 Z" fill="url(#gold-grad)" stroke="#d58300" stroke-width="1" stroke-linejoin="round"/>
      <path d="M22.5 4 L22.5 7 M21 5.5 L24 5.5" stroke="#d58300" stroke-width="0.8"/>
      <circle cx="18" cy="5.5" r="0.8" fill="#ffe066"/>
      <circle cx="27" cy="5.5" r="0.8" fill="#ffe066"/>
    </g>
    <rect x="13" y="21" width="19" height="11" fill="#ffffff" rx="1" stroke="#2b1201" stroke-width="0.5"/>
    <text x="14.5" y="28" font-family="'Outfit', sans-serif" font-weight="900" font-size="5.5" letter-spacing="-0.3">
      <tspan fill="#111827">n</tspan><tspan fill="#dc2626">utella</tspan>
    </text>
  </svg>`
};;

// --- Web Audio sound synthesis ---
class SoundManager {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playMove() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(350, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playCapture() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, this.ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  playCheck() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    
    // Quick double beep warning
    [0, 0.08].forEach(delay => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(580, now + delay);
      gain.gain.setValueAtTime(0.12, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + delay);
      osc.stop(now + delay + 0.06);
    });
  }

  playGameOver(win) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    if (win) {
      // Arpeggio
      const notes = [261.63, 329.63, 392.00, 523.25];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.15, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.30);
      });
    } else {
      // Downwards sad slide
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.6);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.6);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(now + 0.6);
    }
  }
}

const sounds = new SoundManager();

// --- Game UI Controller State ---
let game = new ChessGame();
let selectedSquare = null;
let validMoves = [];
let dragSourceSquare = null;
let boardFlipped = false;
let isPromotionPending = false;
let pendingPromotionMove = null;

// Settings State
let gameMode = 'pvp'; // 'pvp' or 'pve'
let playerColor = 'w'; // 'w' or 'b' or 'random'
let aiDifficulty = 'medium';
let timeLimitMinutes = 10; // 0 = untimed
let currentTurnTime = { w: 600, b: 600 };
let timerIntervalId = null;

// Audio context initializer on first page interaction
document.body.addEventListener('click', () => sounds.init(), { once: true });

// --- Event Listeners and Setup ---
document.addEventListener('DOMContentLoaded', () => {
  setupControlPanel();
  setupBoardInteractions();
  setupModals();
  startNewGame();
});

function setupControlPanel() {
  const gameModeSelect = document.getElementById('game-mode');
  const aiConfig = document.getElementById('ai-config-section');
  const themeSelect = document.getElementById('theme-select');
  const timeLimitSelect = document.getElementById('time-limit');

  gameModeSelect.addEventListener('change', (e) => {
    gameMode = e.target.value;
    if (gameMode === 'pve') {
      aiConfig.style.display = 'block';
    } else {
      aiConfig.style.display = 'none';
    }
  });

  themeSelect.addEventListener('change', (e) => {
    document.body.setAttribute('data-theme', e.target.value);
  });

  timeLimitSelect.addEventListener('change', (e) => {
    timeLimitMinutes = parseInt(e.target.value);
  });

  // Buttons
  document.getElementById('btn-new-game').addEventListener('click', startNewGame);
  document.getElementById('btn-undo').addEventListener('click', undoMove);
  document.getElementById('btn-redo').addEventListener('click', redoMove);
  document.getElementById('btn-resign').addEventListener('click', () => {
    endGame(game.turn === 'w' ? 'Black wins by resignation!' : 'White wins by resignation!', game.turn === 'b');
  });
  document.getElementById('btn-flip-board').addEventListener('click', () => {
    boardFlipped = !boardFlipped;
    renderBoard();
  });
}

function setupModals() {
  document.getElementById('btn-modal-restart').addEventListener('click', () => {
    document.getElementById('game-over-modal').classList.remove('active');
    startNewGame();
  });

  // Promotion Buttons
  const promoButtons = document.querySelectorAll('.promotion-btn');
  promoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!isPromotionPending || !pendingPromotionMove) return;
      
      const type = btn.getAttribute('data-piece');
      const { from, to } = pendingPromotionMove;
      
      executeFinalMove(from, to, type);
      
      // Close modal
      document.getElementById('promotion-modal').classList.remove('active');
      isPromotionPending = false;
      pendingPromotionMove = null;
    });
  });
}

function startNewGame() {
  clearInterval(timerIntervalId);
  timerIntervalId = null;

  game.reset();
  selectedSquare = null;
  validMoves = [];
  dragSourceSquare = null;
  isPromotionPending = false;
  pendingPromotionMove = null;

  // Set selected settings
  gameMode = document.getElementById('game-mode').value;
  aiDifficulty = document.getElementById('ai-difficulty').value;
  
  const chosenColor = document.getElementById('player-color').value;
  if (chosenColor === 'random') {
    playerColor = Math.random() > 0.5 ? 'w' : 'b';
  } else {
    playerColor = chosenColor;
  }

  // Setup timers
  timeLimitMinutes = parseInt(document.getElementById('time-limit').value);
  if (timeLimitMinutes > 0) {
    currentTurnTime.w = timeLimitMinutes * 60;
    currentTurnTime.b = timeLimitMinutes * 60;
    updateTimerDisplay();
    startTimer();
  } else {
    // Hide or disable timer panels
    document.getElementById('timer-w').textContent = '∞';
    document.getElementById('timer-b').textContent = '∞';
    document.getElementById('timer-w').classList.remove('active', 'low-time');
    document.getElementById('timer-b').classList.remove('active', 'low-time');
  }

  // Auto flip board if player color is black
  boardFlipped = (gameMode === 'pve' && playerColor === 'b');

  document.getElementById('game-over-modal').classList.remove('active');

  renderBoard();
  updateHistory();
  updateCapturedPieces();

  // If Player is Black and PVE, trigger initial AI Move
  if (gameMode === 'pve' && playerColor === 'b') {
    triggerAIMove();
  }
}

// --- Sound effects and Turn Clock loops ---
function startTimer() {
  if (timerIntervalId) clearInterval(timerIntervalId);
  
  timerIntervalId = setInterval(() => {
    const activeColor = game.turn;
    currentTurnTime[activeColor]--;

    updateTimerDisplay();

    if (currentTurnTime[activeColor] <= 0) {
      clearInterval(timerIntervalId);
      endGame(activeColor === 'w' ? 'Black wins on time!' : 'White wins on time!', activeColor === 'b');
    }
  }, 1000);
}

function updateTimerDisplay() {
  const wTimer = document.getElementById('timer-w');
  const bTimer = document.getElementById('timer-b');

  if (timeLimitMinutes === 0) return;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  wTimer.textContent = formatTime(currentTurnTime.w);
  bTimer.textContent = formatTime(currentTurnTime.b);

  // Active pulses
  if (game.turn === 'w') {
    wTimer.classList.add('active');
    bTimer.classList.remove('active');
  } else {
    bTimer.classList.add('active');
    wTimer.classList.remove('active');
  }

  // Low time alert
  if (currentTurnTime.w < 30) wTimer.classList.add('low-time');
  else wTimer.classList.remove('low-time');

  if (currentTurnTime.b < 30) bTimer.classList.add('low-time');
  else bTimer.classList.remove('low-time');
}

// --- Board Rendering ---
function renderBoard() {
  const boardEl = document.getElementById('chessboard');
  boardEl.innerHTML = '';

  const lastMove = game.history[game.history.length - 1];

  for (let r = 0; r < 8; r++) {
    const row = boardFlipped ? 7 - r : r;
    for (let c = 0; c < 8; c++) {
      const col = boardFlipped ? 7 - c : c;

      const squareEl = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      squareEl.className = `square ${isLight ? 'light' : 'dark'}`;
      squareEl.setAttribute('data-row', row);
      squareEl.setAttribute('data-col', col);

      // Coordinates
      if (col === (boardFlipped ? 7 : 0)) {
        const rankEl = document.createElement('div');
        rankEl.className = 'square-coord coord-rank';
        rankEl.textContent = 8 - row;
        squareEl.appendChild(rankEl);
      }
      if (row === (boardFlipped ? 0 : 7)) {
        const fileEl = document.createElement('div');
        fileEl.className = 'square-coord coord-file';
        fileEl.textContent = String.fromCharCode(97 + col);
        squareEl.appendChild(fileEl);
      }

      // Add last move styling
      if (lastMove) {
        if (lastMove.from.r === row && lastMove.from.c === col) {
          squareEl.classList.add('last-move-source');
        }
        if (lastMove.to.r === row && lastMove.to.c === col) {
          squareEl.classList.add('last-move-dest');
        }
      }

      // Add checked King indicator
      if (game.isKingInCheck(game.turn)) {
        const kingSq = game.getKingSquare(game.turn);
        if (kingSq && kingSq.r === row && kingSq.c === col) {
          squareEl.classList.add('check');
        }
      }

      // Piece styling
      const piece = game.getPiece(row, col);
      if (piece) {
        const pieceEl = document.createElement('div');
        pieceEl.className = 'piece';
        pieceEl.setAttribute('draggable', gameMode === 'pve' && game.turn !== playerColor ? 'false' : 'true');
        pieceEl.innerHTML = PIECE_SVGS[piece];
        squareEl.appendChild(pieceEl);
      }

      // Highlight selected square
      if (selectedSquare && selectedSquare.r === row && selectedSquare.c === col) {
        squareEl.classList.add('selected');
      }

      // Valid move hints
      const validDest = validMoves.find(m => m.r === row && m.c === col);
      if (validDest) {
        const indicator = document.createElement('div');
        if (piece) {
          indicator.className = 'valid-capture-indicator';
        } else {
          indicator.className = 'valid-move-indicator';
        }
        squareEl.appendChild(indicator);
      }

      boardEl.appendChild(squareEl);
    }
  }
}

// --- Drag & Drop/Click Interactions ---
function setupBoardInteractions() {
  const boardEl = document.getElementById('chessboard');

  // Click-to-move
  boardEl.addEventListener('click', (e) => {
    if (isPromotionPending) return;
    if (gameMode === 'pve' && game.turn !== playerColor) return;

    const square = e.target.closest('.square');
    if (!square) return;

    const r = parseInt(square.getAttribute('data-row'));
    const c = parseInt(square.getAttribute('data-col'));

    const piece = game.getPiece(r, c);

    // If piece is clicked and matches active turn
    if (piece && piece[0] === game.turn) {
      if (selectedSquare && selectedSquare.r === r && selectedSquare.c === c) {
        selectedSquare = null;
        validMoves = [];
      } else {
        selectedSquare = { r, c };
        validMoves = game.getValidMoves(r, c);
      }
      renderBoard();
    } else if (selectedSquare) {
      // Clicked destination
      const move = validMoves.find(m => m.r === r && m.c === c);
      if (move) {
        handleMoveAttempt(selectedSquare, { r, c });
      } else {
        // Deselect
        selectedSquare = null;
        validMoves = [];
        renderBoard();
      }
    }
  });

  // Drag and Drop
  boardEl.addEventListener('dragstart', (e) => {
    if (isPromotionPending) {
      e.preventDefault();
      return;
    }
    if (gameMode === 'pve' && game.turn !== playerColor) {
      e.preventDefault();
      return;
    }

    const piece = e.target.closest('.piece');
    if (!piece) return;

    const square = piece.parentNode;
    const r = parseInt(square.getAttribute('data-row'));
    const c = parseInt(square.getAttribute('data-col'));

    const pieceColor = game.getPiece(r, c)[0];
    if (pieceColor !== game.turn) {
      e.preventDefault();
      return;
    }

    dragSourceSquare = { r, c };
    selectedSquare = { r, c };
    validMoves = game.getValidMoves(r, c);
    
    // Add drag transparent style
    setTimeout(() => piece.classList.add('dragging'), 0);
    renderBoard();
  });

  boardEl.addEventListener('dragend', (e) => {
    const piece = e.target.closest('.piece');
    if (piece) piece.classList.remove('dragging');
    dragSourceSquare = null;
  });

  boardEl.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  boardEl.addEventListener('drop', (e) => {
    e.preventDefault();
    if (!dragSourceSquare) return;

    const targetSquare = e.target.closest('.square');
    if (!targetSquare) return;

    const tr = parseInt(targetSquare.getAttribute('data-row'));
    const tc = parseInt(targetSquare.getAttribute('data-col'));

    const move = validMoves.find(m => m.r === tr && m.c === tc);
    if (move) {
      handleMoveAttempt(dragSourceSquare, { r: tr, c: tc });
    } else {
      selectedSquare = null;
      validMoves = [];
      renderBoard();
    }
  });
}

function handleMoveAttempt(from, to) {
  const piece = game.getPiece(from.r, from.c);

  // Check for Pawn Promotion triggering
  const isPawn = piece[1] === 'p';
  const promoRow = piece[0] === 'w' ? 0 : 7;
  if (isPawn && to.r === promoRow) {
    // Stop & trigger promotion dialog choice
    isPromotionPending = true;
    pendingPromotionMove = { from, to };
    
    const promoModal = document.getElementById('promotion-modal');
    
    // Adjust modal piece options based on color
    const modalPieces = promoModal.querySelectorAll('.promotion-btn');
    modalPieces.forEach(btn => {
      const type = btn.getAttribute('data-piece');
      btn.innerHTML = PIECE_SVGS[piece[0] + type];
    });

    promoModal.classList.add('active');
    return;
  }

  executeFinalMove(from, to, 'q'); // default promotion is queen
}

function executeFinalMove(from, to, promotionType) {
  const targetPiece = game.getPiece(to.r, to.c);
  const success = game.makeMove(from, to, promotionType);

  if (success) {
    // Sound FX
    if (game.isKingInCheck(game.turn)) {
      sounds.playCheck();
    } else if (targetPiece) {
      sounds.playCapture();
    } else {
      sounds.playMove();
    }

    selectedSquare = null;
    validMoves = [];

    renderBoard();
    updateHistory();
    updateCapturedPieces();

    // Check game termination conditions
    if (checkGameStatus()) return;

    if (gameMode === 'pve') {
      triggerAIMove();
    }
  }
}

// --- AI Play execution wrapper ---
function triggerAIMove() {
  // Put a tiny delay to give a feeling of engine processing, and keep the main UI frame rendering smoothly
  setTimeout(() => {
    if (game.turn === playerColor) return; // safety check
    
    const aiMove = getBestMove(game, aiDifficulty);
    if (aiMove) {
      const targetPiece = game.getPiece(aiMove.to.r, aiMove.to.c);
      
      // Auto promote to Queen for simplicity of AI evaluation (highly standard)
      game.makeMove(aiMove.from, aiMove.to, aiMove.to.promotion || 'q');

      // Sound FX
      if (game.isKingInCheck(game.turn)) {
        sounds.playCheck();
      } else if (targetPiece) {
        sounds.playCapture();
      } else {
        sounds.playMove();
      }

      renderBoard();
      updateHistory();
      updateCapturedPieces();
      checkGameStatus();
    }
  }, 300);
}

// --- Post-Move Evaluations ---
function checkGameStatus() {
  if (game.isCheckmate()) {
    clearInterval(timerIntervalId);
    const winColor = game.turn === 'w' ? 'Black' : 'White';
    sounds.playGameOver(gameMode === 'pvp' || (game.turn !== playerColor));
    endGame(`Checkmate! ${winColor} wins!`, game.turn === playerColor);
    return true;
  }

  if (game.isStalemate()) {
    clearInterval(timerIntervalId);
    endGame('Draw by Stalemate!', false);
    return true;
  }

  const drawReason = game.isDraw();
  if (drawReason) {
    clearInterval(timerIntervalId);
    let msg = 'Draw!';
    if (drawReason === 'insufficient') msg = 'Draw by insufficient material!';
    if (drawReason === '50-move') msg = 'Draw by 50-move rule!';
    endGame(msg, false);
    return true;
  }

  return false;
}

function endGame(message, playerWon) {
  const modal = document.getElementById('game-over-modal');
  document.getElementById('game-over-text').textContent = message;
  modal.classList.add('active');
}

// --- UI Side-Panels Rendering ---
function updateHistory() {
  const container = document.getElementById('move-list');
  container.innerHTML = '';

  for (let i = 0; i < game.history.length; i += 2) {
    const moveIndex = Math.floor(i / 2) + 1;
    
    const idxEl = document.createElement('div');
    idxEl.className = 'move-index';
    idxEl.textContent = `${moveIndex}.`;
    container.appendChild(idxEl);

    // White Move
    const wMove = game.history[i];
    const wEl = document.createElement('div');
    wEl.className = 'move-notation';
    wEl.textContent = wMove.notation;
    wEl.addEventListener('click', () => navigateHistory(i));
    container.appendChild(wEl);

    // Black Move
    const bMove = game.history[i + 1];
    if (bMove) {
      const bEl = document.createElement('div');
      bEl.className = 'move-notation';
      bEl.textContent = bMove.notation;
      bEl.addEventListener('click', () => navigateHistory(i + 1));
      container.appendChild(bEl);
    }
  }

  // Auto scroll log to bottom
  const wrapper = document.getElementById('history-wrapper');
  wrapper.scrollTop = wrapper.scrollHeight;
}

function navigateHistory(index) {
  // Let the user travel back in time on click!
  // To keep it simple but beautiful, they can browse the log and board will render that snapshot state
  // If they make a move from that snapshot, they fork the game (standard)
  // Let's implement full state recovery to the chosen history index:
  
  // Save current length
  const steps = game.history.length - 1 - index;
  if (steps > 0) {
    for (let s = 0; s < steps; s++) {
      game.undo();
    }
  } else if (steps < 0) {
    for (let s = 0; s < Math.abs(steps); s++) {
      game.redo();
    }
  }

  renderBoard();
  updateHistory();
  
  // Highlight active move in log
  const notations = document.querySelectorAll('.move-notation');
  if (notations[index]) {
    notations[index].classList.add('active');
  }
}

function updateCapturedPieces() {
  const wCapturedEl = document.getElementById('captured-w');
  const bCapturedEl = document.getElementById('captured-b');

  wCapturedEl.innerHTML = '';
  bCapturedEl.innerHTML = '';

  // Calculate starting count minus current count
  const initialCounts = {
    wp: 8, wn: 2, wb: 2, wr: 2, wq: 1,
    bp: 8, bn: 2, bb: 2, br: 2, bq: 1
  };

  const currentCounts = {
    wp: 0, wn: 0, wb: 0, wr: 0, wq: 0,
    bp: 0, bn: 0, bb: 0, br: 0, bq: 0
  };

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = game.getPiece(r, c);
      if (p && p[1] !== 'k') {
        currentCounts[p]++;
      }
    }
  }

  // Render difference (captured pieces)
  const pieceWeights = { q: 9, r: 5, b: 3, n: 3, p: 1 };
  
  const drawList = (color, container) => {
    let captured = [];
    Object.keys(initialCounts).forEach(key => {
      if (key[0] === color) {
        const diff = initialCounts[key] - currentCounts[key];
        for (let d = 0; d < diff; d++) {
          captured.push(key);
        }
      }
    });

    // Sort captured pieces by value (highest first)
    captured.sort((a, b) => pieceWeights[b[1]] - pieceWeights[a[1]]);

    captured.forEach(p => {
      const span = document.createElement('span');
      // For captured display, rendering smaller inline pieces looks neat
      span.innerHTML = PIECE_SVGS[p];
      span.style.width = '24px';
      span.style.height = '24px';
      span.style.display = 'inline-block';
      container.appendChild(span);
    });
  };

  // Black captured (White's captures) show on black captured container
  drawList('b', wCapturedEl); // White captured pieces (White's collection of captured Black pieces)
  drawList('w', bCapturedEl); // Black captured pieces (Black's collection of captured White pieces)
}

function undoMove() {
  if (gameMode === 'pve') {
    // Undo 2 steps to rollback both AI move and Player move
    game.undo();
    game.undo();
  } else {
    game.undo();
  }
  selectedSquare = null;
  validMoves = [];
  renderBoard();
  updateHistory();
  updateCapturedPieces();
}

function redoMove() {
  if (gameMode === 'pve') {
    game.redo();
    game.redo();
  } else {
    game.redo();
  }
  selectedSquare = null;
  validMoves = [];
  renderBoard();
  updateHistory();
  updateCapturedPieces();
}
