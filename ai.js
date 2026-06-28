// Piece Square Tables for positional evaluation
// For White pieces, Row 0 is Rank 8 (opposite side), Row 7 is Rank 1 (home side)
// For Black pieces, we mirror the tables vertically

const PAWN_PST = [
  [  0,   0,   0,   0,   0,   0,   0,   0],
  [ 50,  50,  50,  50,  50,  50,  50,  50],
  [ 10,  10,  20,  30,  30,  20,  10,  10],
  [  5,   5,  10,  25,  25,  10,   5,   5],
  [  0,   0,   0,  20,  20,   0,   0,   0],
  [  5,  -5, -10,   0,   0, -10,  -5,   5],
  [  5,  10,  10, -20, -20,  10,  10,   5],
  [  0,   0,   0,   0,   0,   0,   0,   0]
];

const KNIGHT_PST = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20,   0,   0,   0,   0, -20, -40],
  [-30,   0,  10,  15,  15,  10,   0, -30],
  [-30,   5,  15,  20,  20,  15,   5, -30],
  [-30,   0,  15,  20,  20,  15,   0, -30],
  [-30,   5,  10,  15,  15,  10,   5, -30],
  [-40, -20,   0,   5,   5,   0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50]
];

const BISHOP_PST = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10,   0,   0,   0,   0,   0,   0, -10],
  [-10,   0,   5,  10,  10,   5,   0, -10],
  [-10,   5,   5,  10,  10,   5,   5, -10],
  [-10,   0,  10,  10,  10,  10,   0, -10],
  [-10,  10,  10,  10,  10,  10,  10, -10],
  [-10,   5,   0,   0,   0,   0,   5, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20]
];

const ROOK_PST = [
  [  0,   0,   0,   0,   0,   0,   0,   0],
  [  5,  10,  10,  10,  10,  10,  10,   5],
  [ -5,   0,   0,   0,   0,   0,   0,  -5],
  [ -5,   0,   0,   0,   0,   0,   0,  -5],
  [ -5,   0,   0,   0,   0,   0,   0,  -5],
  [ -5,   0,   0,   0,   0,   0,   0,  -5],
  [ -5,   0,   0,   0,   0,   0,   0,  -5],
  [  0,   0,   0,   5,   5,   5,   0,   0]
];

const QUEEN_PST = [
  [-20, -10, -10,  -5,  -5, -10, -10, -20],
  [-10,   0,   0,   0,   0,   0,   0, -10],
  [-10,   0,   5,   5,   5,   5,   0, -10],
  [ -5,   0,   5,   5,   5,   5,   0,  -5],
  [  0,   0,   5,   5,   5,   5,   0,  -5],
  [-10,   5,   5,   5,   5,   5,   0, -10],
  [-10,   0,   5,   0,   0,   5,   0, -10],
  [-20, -10, -10,  -5,  -5, -10, -10, -20]
];

const KING_MID_PST = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [ 20,  20,   0,   0,   0,   0,  20,  20],
  [ 20,  30,  10,   0,   0,  10,  30,  20]
];

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000
};

// Main static evaluation function
function evaluateBoard(board) {
  let score = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;

      const color = piece[0];
      const type = piece[1];
      let value = PIECE_VALUES[type];
      let pstValue = 0;

      // Determine square table based on piece type
      let table;
      switch (type) {
        case 'p': table = PAWN_PST; break;
        case 'n': table = KNIGHT_PST; break;
        case 'b': table = BISHOP_PST; break;
        case 'r': table = ROOK_PST; break;
        case 'q': table = QUEEN_PST; break;
        case 'k': table = KING_MID_PST; break;
      }

      if (table) {
        // White moves up (Row 7 to 0), Black moves down (Row 0 to 7)
        if (color === 'w') {
          pstValue = table[r][c];
        } else {
          // Mirror row for Black pieces
          pstValue = table[7 - r][c];
        }
      }

      const totalVal = value + pstValue;

      if (color === 'w') {
        score += totalVal;
      } else {
        score -= totalVal;
      }
    }
  }

  return score;
}

// Alpha-Beta Minimax search with basic move sorting for pruning efficiency
function minimax(game, depth, alpha, beta, isMaximizing) {
  if (depth === 0) {
    return evaluateBoard(game.board);
  }

  const activeColor = game.turn;
  const legalMoves = game.getAllLegalMoves(activeColor);

  // Checkmate or Stalemate handling
  if (legalMoves.length === 0) {
    if (game.isKingInCheck(activeColor)) {
      // Checkmate: return large score penalty/reward adjusted by depth to prefer faster mates
      return isMaximizing ? -100000 - depth : 100000 + depth;
    }
    return 0; // Stalemate / Draw
  }

  // Basic move ordering: captures first to improve alpha-beta cutoff rates
  legalMoves.sort((a, b) => {
    const aTarget = game.getPiece(a.to.r, a.to.c);
    const bTarget = game.getPiece(b.to.r, b.to.c);
    if (aTarget && !bTarget) return -1;
    if (!aTarget && bTarget) return 1;
    if (aTarget && bTarget) {
      // SVVI (Victim minus Attacker score difference)
      const aVal = PIECE_VALUES[aTarget[1]] - PIECE_VALUES[game.getPiece(a.from.r, a.from.c)[1]];
      const bVal = PIECE_VALUES[bTarget[1]] - PIECE_VALUES[game.getPiece(b.from.r, b.from.c)[1]];
      return bVal - aVal;
    }
    return 0;
  });

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const m of legalMoves) {
      const state = game.cloneState();
      game.executeMove(m.from.r, m.from.c, m.to.r, m.to.c, m.to.promotion || 'q', true);
      
      // Toggle active turn manually for minimax recursive check
      game.turn = game.turn === 'w' ? 'b' : 'w';

      const evalScore = minimax(game, depth - 1, alpha, beta, false);
      game.restoreState(state);

      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) {
        break; // Beta cut-off
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of legalMoves) {
      const state = game.cloneState();
      game.executeMove(m.from.r, m.from.c, m.to.r, m.to.c, m.to.promotion || 'q', true);
      
      // Toggle active turn manually
      game.turn = game.turn === 'w' ? 'b' : 'w';

      const evalScore = minimax(game, depth - 1, alpha, beta, true);
      game.restoreState(state);

      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) {
        break; // Alpha cut-off
      }
    }
    return minEval;
  }
}

// Selects the best move based on game settings and difficulty levels
function getBestMove(game, difficulty = 'medium') {
  const activeColor = game.turn;
  const legalMoves = game.getAllLegalMoves(activeColor);

  if (legalMoves.length === 0) return null;

  // Easy mode: random legal move (with minor bias to capture pieces if available)
  if (difficulty === 'easy') {
    const captures = legalMoves.filter(m => game.getPiece(m.to.r, m.to.c) !== null);
    if (captures.length > 0 && Math.random() > 0.4) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    return legalMoves[Math.floor(Math.random() * legalMoves.length)];
  }

  // Determine search depth based on difficulty
  const searchDepth = difficulty === 'hard' ? 3 : 2;

  let bestMove = null;
  const isMaximizing = activeColor === 'w';
  
  let bestValue = isMaximizing ? -Infinity : Infinity;
  let alpha = -Infinity;
  let beta = Infinity;

  // Simple move shuffle to avoid playing identical moves in identical layouts
  legalMoves.sort(() => Math.random() - 0.5);

  // Move ordering: put captures first
  legalMoves.sort((a, b) => {
    const aTarget = game.getPiece(a.to.r, a.to.c);
    const bTarget = game.getPiece(b.to.r, b.to.c);
    return (bTarget ? 1 : 0) - (aTarget ? 1 : 0);
  });

  for (const m of legalMoves) {
    const state = game.cloneState();
    game.executeMove(m.from.r, m.from.c, m.to.r, m.to.c, m.to.promotion || 'q', true);
    
    // Toggle active turn
    game.turn = game.turn === 'w' ? 'b' : 'w';

    // Calculate leaf score
    const evalScore = minimax(game, searchDepth - 1, alpha, beta, !isMaximizing);
    game.restoreState(state);

    if (isMaximizing) {
      if (evalScore > bestValue) {
        bestValue = evalScore;
        bestMove = m;
      }
      alpha = Math.max(alpha, evalScore);
    } else {
      if (evalScore < bestValue) {
        bestValue = evalScore;
        bestMove = m;
      }
      beta = Math.min(beta, evalScore);
    }
  }

  return bestMove;
}
