class ChessGame {
  constructor() {
    this.reset();
  }

  reset() {
    // Board representation: 8x8 matrix
    // Row 0 = Rank 8 (Black side), Row 7 = Rank 1 (White side)
    // Col 0 = File a, Col 7 = File h
    // Pieces: 'wp' = White Pawn, 'br' = Black Rook, etc.
    this.board = [
      ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'],
      ['bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp'],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      ['wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp'],
      ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr']
    ];

    this.turn = 'w'; // 'w' or 'b'
    
    this.castlingRights = {
      w: { kingSide: true, queenSide: true },
      b: { kingSide: true, queenSide: true }
    };

    this.enPassantSquare = null; // e.g., { r: 5, c: 2 } if c6 is en passant
    this.halfmoveClock = 0; // for 50-move rule
    this.fullmoveNumber = 1;

    this.history = []; // stack of completed moves for undo
    this.redoStack = []; // stack for redo
  }

  getPiece(r, c) {
    if (r < 0 || r > 7 || c < 0 || c > 7) return null;
    return this.board[r][c];
  }

  setPiece(r, c, piece) {
    if (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
      this.board[r][c] = piece;
    }
  }

  cloneState() {
    return {
      board: this.board.map(row => [...row]),
      turn: this.turn,
      castlingRights: {
        w: { ...this.castlingRights.w },
        b: { ...this.castlingRights.b }
      },
      enPassantSquare: this.enPassantSquare ? { ...this.enPassantSquare } : null,
      halfmoveClock: this.halfmoveClock,
      fullmoveNumber: this.fullmoveNumber
    };
  }

  restoreState(state) {
    this.board = state.board.map(row => [...row]);
    this.turn = state.turn;
    this.castlingRights = {
      w: { ...state.castlingRights.w },
      b: { ...state.castlingRights.b }
    };
    this.enPassantSquare = state.enPassantSquare ? { ...state.enPassantSquare } : null;
    this.halfmoveClock = state.halfmoveClock;
    this.fullmoveNumber = state.fullmoveNumber;
  }

  // Generate pseudo-legal moves for a piece at (r, c)
  getPseudoMoves(r, c) {
    const piece = this.getPiece(r, c);
    if (!piece) return [];
    
    const color = piece[0];
    const type = piece[1];
    let moves = [];

    switch (type) {
      case 'p': // Pawn
        moves = this.getPawnMoves(r, c, color);
        break;
      case 'n': // Knight
        moves = this.getKnightMoves(r, c, color);
        break;
      case 'b': // Bishop
        moves = this.getSlidingMoves(r, c, color, [[1, 1], [1, -1], [-1, 1], [-1, -1]]);
        break;
      case 'r': // Rook
        moves = this.getSlidingMoves(r, c, color, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
        break;
      case 'q': // Queen
        moves = this.getSlidingMoves(r, c, color, [
          [1, 1], [1, -1], [-1, 1], [-1, -1],
          [1, 0], [-1, 0], [0, 1], [0, -1]
        ]);
        break;
      case 'k': // King
        moves = this.getKingMoves(r, c, color);
        break;
    }
    return moves;
  }

  // Get legal moves (pseudo-legal moves filtered by check verification)
  getValidMoves(r, c) {
    const piece = this.getPiece(r, c);
    if (!piece || piece[0] !== this.turn) return [];

    const pseudo = this.getPseudoMoves(r, c);
    const legal = [];

    for (const m of pseudo) {
      // Simulate move
      const state = this.cloneState();
      this.executeMove(r, c, m.r, m.c, m.promotion || 'q', false);

      // Verify that after this move, our king is not in check
      if (!this.isKingInCheck(state.turn)) {
        legal.push(m);
      }
      this.restoreState(state);
    }

    // Add castling moves if it's the king and not currently in check
    if (piece[1] === 'k' && !this.isKingInCheck(piece[0])) {
      const castleMoves = this.getCastleMoves(r, c, piece[0]);
      legal.push(...castleMoves);
    }

    return legal;
  }

  getPawnMoves(r, c, color) {
    const moves = [];
    const dir = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    const promoRow = color === 'w' ? 0 : 7;

    // Single step forward
    const nextRow = r + dir;
    if (this.isEmpty(nextRow, c)) {
      if (nextRow === promoRow) {
        // Promotion options
        ['q', 'r', 'b', 'n'].forEach(p => moves.push({ r: nextRow, c, promotion: p }));
      } else {
        moves.push({ r: nextRow, c });
      }

      // Double step forward (only from starting row)
      const doubleRow = r + 2 * dir;
      if (r === startRow && this.isEmpty(doubleRow, c)) {
        moves.push({ r: doubleRow, c });
      }
    }

    // Diagonal captures (standard and en passant)
    const attackCols = [c - 1, c + 1];
    for (const ac of attackCols) {
      if (ac < 0 || ac > 7) continue;

      const destPiece = this.getPiece(nextRow, ac);
      if (destPiece && destPiece[0] !== color) {
        if (nextRow === promoRow) {
          ['q', 'r', 'b', 'n'].forEach(p => moves.push({ r: nextRow, c: ac, promotion: p }));
        } else {
          moves.push({ r: nextRow, c: ac });
        }
      }

      // En Passant check
      if (this.enPassantSquare && this.enPassantSquare.r === nextRow && this.enPassantSquare.c === ac) {
        moves.push({ r: nextRow, c: ac, enPassant: true });
      }
    }

    return moves;
  }

  getKnightMoves(r, c, color) {
    const moves = [];
    const offsets = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];

    for (const [dr, dc] of offsets) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;

      const target = this.getPiece(nr, nc);
      if (!target || target[0] !== color) {
        moves.push({ r: nr, c: nc });
      }
    }
    return moves;
  }

  getSlidingMoves(r, c, color, directions) {
    const moves = [];
    for (const [dr, dc] of directions) {
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7) {
        const piece = this.getPiece(nr, nc);
        if (!piece) {
          moves.push({ r: nr, c: nc });
        } else {
          if (piece[0] !== color) {
            moves.push({ r: nr, c: nc }); // Capture
          }
          break; // Blocked
        }
        nr += dr;
        nc += dc;
      }
    }
    return moves;
  }

  getKingMoves(r, c, color) {
    const moves = [];
    const offsets = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1]
    ];

    for (const [dr, dc] of offsets) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;

      const target = this.getPiece(nr, nc);
      if (!target || target[0] !== color) {
        moves.push({ r: nr, c: nc });
      }
    }
    return moves;
  }

  getCastleMoves(r, c, color) {
    const moves = [];
    const rights = this.castlingRights[color];
    const enemyColor = color === 'w' ? 'b' : 'w';

    if (!rights) return [];

    // King-side Castling
    if (rights.kingSide) {
      const empty1 = this.isEmpty(r, c + 1);
      const empty2 = this.isEmpty(r, c + 2);
      if (empty1 && empty2) {
        // Ensure squares king passes through are not attacked
        if (!this.isSquareAttacked(r, c + 1, enemyColor) && !this.isSquareAttacked(r, c + 2, enemyColor)) {
          moves.push({ r, c: c + 2, castle: 'k' });
        }
      }
    }

    // Queen-side Castling
    if (rights.queenSide) {
      const empty1 = this.isEmpty(r, c - 1);
      const empty2 = this.isEmpty(r, c - 2);
      const empty3 = this.isEmpty(r, c - 3);
      if (empty1 && empty2 && empty3) {
        // Ensure squares king passes through are not attacked (only c-1 and c-2 are landing/passing squares)
        if (!this.isSquareAttacked(r, c - 1, enemyColor) && !this.isSquareAttacked(r, c - 2, enemyColor)) {
          moves.push({ r, c: c - 2, castle: 'q' });
        }
      }
    }

    return moves;
  }

  isEmpty(r, c) {
    if (r < 0 || r > 7 || c < 0 || c > 7) return false;
    return this.board[r][c] === null;
  }

  // Returns true if square (r, c) is attacked by any piece of attackerColor
  isSquareAttacked(r, c, attackerColor) {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = this.getPiece(row, col);
        if (piece && piece[0] === attackerColor) {
          // Pawn attack paths (special check because pawn movement != attack path)
          if (piece[1] === 'p') {
            const dir = attackerColor === 'w' ? -1 : 1;
            if (row + dir === r && (col - 1 === c || col + 1 === c)) {
              return true;
            }
          } else {
            // For other pieces, check if target square is in pseudo-legal moves list
            const pseudo = this.getPseudoMoves(row, col);
            if (pseudo.some(m => m.r === r && m.c === c)) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }

  isKingInCheck(color) {
    // Find king position
    let kr = -1, kc = -1;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.getPiece(r, c);
        if (p === color + 'k') {
          kr = r;
          kc = c;
          break;
        }
      }
      if (kr !== -1) break;
    }

    if (kr === -1) return false; // King captured (shouldn't happen in legal moves)
    const enemyColor = color === 'w' ? 'b' : 'w';
    return this.isSquareAttacked(kr, kc, enemyColor);
  }

  // Get active color's king square coordinates
  getKingSquare(color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.board[r][c] === color + 'k') return { r, c };
      }
    }
    return null;
  }

  getAllLegalMoves(color) {
    const moves = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = this.getPiece(r, c);
        if (piece && piece[0] === color) {
          const valid = this.getValidMoves(r, c);
          valid.forEach(m => {
            moves.push({ from: { r, c }, to: m });
          });
        }
      }
    }
    return moves;
  }

  // Perform full move execution (handles actual state transitions, history logging, and turn progression)
  makeMove(from, to, promotionType = 'q') {
    const validMoves = this.getValidMoves(from.r, from.c);
    const chosenMove = validMoves.find(m => m.r === to.r && m.c === to.c);
    if (!chosenMove) return false;

    // Clone state for history tracking before change
    const preState = this.cloneState();

    const piece = this.getPiece(from.r, from.c);
    const targetPiece = this.getPiece(to.r, to.c);

    // Save logs for undo
    const moveLog = {
      from: { ...from },
      to: { ...to },
      piece,
      captured: targetPiece,
      preState,
      notation: this.generateAlgebraicNotation(from, to, piece, targetPiece, chosenMove)
    };

    // Execute core move logic
    this.executeMove(from.r, from.c, to.r, to.c, promotionType, true);

    // Update halfmove clock (reset on pawn push or capture, increment otherwise)
    if (piece[1] === 'p' || targetPiece) {
      this.halfmoveClock = 0;
    } else {
      this.halfmoveClock++;
    }

    // Update enPassant state
    if (piece[1] === 'p' && Math.abs(from.r - to.r) === 2) {
      this.enPassantSquare = { r: (from.r + to.r) / 2, c: from.c };
    } else {
      this.enPassantSquare = null;
    }

    // Adjust fullmove clock & toggle active player
    if (this.turn === 'b') {
      this.fullmoveNumber++;
      this.turn = 'w';
    } else {
      this.turn = 'b';
    }

    // Save history
    this.history.push(moveLog);
    this.redoStack = []; // Clear redo stack on new moves
    return true;
  }

  executeMove(fr, fc, tr, tc, promotionType, actualExecution) {
    const piece = this.getPiece(fr, fc);
    const color = piece[0];

    // En Passant capture logic
    const isEP = piece[1] === 'p' && this.enPassantSquare && tr === this.enPassantSquare.r && tc === this.enPassantSquare.c;
    if (isEP) {
      this.setPiece(fr, tc, null); // Clear captured pawn
    }

    // Castling logic
    const isKing = piece[1] === 'k';
    if (isKing && Math.abs(fc - tc) === 2) {
      const isKingSide = tc > fc;
      const rookFromCol = isKingSide ? 7 : 0;
      const rookToCol = isKingSide ? 5 : 3;
      const rook = this.getPiece(fr, rookFromCol);
      this.setPiece(fr, rookToCol, rook);
      this.setPiece(fr, rookFromCol, null);
    }

    // Set piece to destination
    if (piece[1] === 'p' && (tr === 0 || tr === 7)) {
      // Promotion
      this.setPiece(tr, tc, color + promotionType);
    } else {
      this.setPiece(tr, tc, piece);
    }
    this.setPiece(fr, fc, null);

    // Update castling rights if king or rooks move
    if (actualExecution) {
      if (piece === 'wk') {
        this.castlingRights.w.kingSide = false;
        this.castlingRights.w.queenSide = false;
      } else if (piece === 'bk') {
        this.castlingRights.b.kingSide = false;
        this.castlingRights.b.queenSide = false;
      } else if (piece === 'wr' && fr === 7 && fc === 7) {
        this.castlingRights.w.kingSide = false;
      } else if (piece === 'wr' && fr === 7 && fc === 0) {
        this.castlingRights.w.queenSide = false;
      } else if (piece === 'br' && fr === 0 && fc === 7) {
        this.castlingRights.b.kingSide = false;
      } else if (piece === 'br' && fr === 0 && fc === 0) {
        this.castlingRights.b.queenSide = false;
      }

      // If an enemy rook is captured, adjust their castling rights
      if (tr === 7 && tc === 7) this.castlingRights.w.kingSide = false;
      if (tr === 7 && tc === 0) this.castlingRights.w.queenSide = false;
      if (tr === 0 && tc === 7) this.castlingRights.b.kingSide = false;
      if (tr === 0 && tc === 0) this.castlingRights.b.queenSide = false;
    }
  }

  undo() {
    if (this.history.length === 0) return false;
    const lastMove = this.history.pop();
    this.redoStack.push(lastMove);
    this.restoreState(lastMove.preState);
    return true;
  }

  redo() {
    if (this.redoStack.length === 0) return false;
    const move = this.redoStack.pop();
    // Simply make the move manually, saving its states again
    const preState = this.cloneState();
    this.executeMove(move.from.r, move.from.c, move.to.r, move.to.c, move.to.promotion || 'q', true);
    
    // En Passant update
    if (move.piece[1] === 'p' && Math.abs(move.from.r - move.to.r) === 2) {
      this.enPassantSquare = { r: (move.from.r + move.to.r) / 2, c: move.from.c };
    } else {
      this.enPassantSquare = null;
    }

    if (move.piece[1] === 'p' || move.captured) {
      this.halfmoveClock = 0;
    } else {
      this.halfmoveClock++;
    }

    if (this.turn === 'b') {
      this.fullmoveNumber++;
      this.turn = 'w';
    } else {
      this.turn = 'b';
    }

    this.history.push(move);
    return true;
  }

  isCheckmate() {
    if (!this.isKingInCheck(this.turn)) return false;
    const moves = this.getAllLegalMoves(this.turn);
    return moves.length === 0;
  }

  isStalemate() {
    if (this.isKingInCheck(this.turn)) return false;
    const moves = this.getAllLegalMoves(this.turn);
    return moves.length === 0;
  }

  isDraw() {
    // 50-move rule
    if (this.halfmoveClock >= 100) return '50-move';

    // Insufficient material
    if (this.isInsufficientMaterial()) return 'insufficient';

    // Threefold repetition could be checked here, but standard insufficient/stalemate is primary
    return null;
  }

  isInsufficientMaterial() {
    let pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p) pieces.push(p);
      }
    }

    // King vs King
    if (pieces.length === 2) return true;

    // King & Bishop vs King or King & Knight vs King
    if (pieces.length === 3) {
      if (pieces.some(p => p[1] === 'b' || p[1] === 'n')) {
        return true;
      }
    }

    // King & Bishop vs King & Bishop (same color squares)
    if (pieces.length === 4) {
      const whiteBishops = pieces.filter(p => p === 'wb');
      const blackBishops = pieces.filter(p => p === 'bb');
      if (whiteBishops.length === 1 && blackBishops.length === 1) {
        // Find square color of white bishop and black bishop
        let wbSqColor = null;
        let bbSqColor = null;
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if (this.board[r][c] === 'wb') wbSqColor = (r + c) % 2;
            if (this.board[r][c] === 'bb') bbSqColor = (r + c) % 2;
          }
        }
        if (wbSqColor === bbSqColor) return true;
      }
    }

    return false;
  }

  generateAlgebraicNotation(from, to, piece, targetPiece, moveMeta) {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    if (moveMeta.castle) {
      return moveMeta.castle === 'k' ? 'O-O' : 'O-O-O';
    }

    let notation = '';
    const type = piece[1];

    if (type !== 'p') {
      notation += type.toUpperCase();
    }

    // Ambiguity resolution could be added, but simplicity is fine for logs.
    if (targetPiece || moveMeta.enPassant) {
      if (type === 'p') {
        notation += files[from.c];
      }
      notation += 'x';
    }

    notation += files[to.c] + ranks[to.r];

    if (moveMeta.promotion) {
      notation += '=' + moveMeta.promotion.toUpperCase();
    }

    // Check check/checkmate recursively
    const simulatedState = this.cloneState();
    this.executeMove(from.r, from.c, to.r, to.c, moveMeta.promotion || 'q', false);
    const opponent = this.turn === 'w' ? 'b' : 'w';
    if (this.isKingInCheck(opponent)) {
      // Test if checkmate
      const oppMoves = this.getAllLegalMoves(opponent);
      if (oppMoves.length === 0) {
        notation += '#';
      } else {
        notation += '+';
      }
    }
    this.restoreState(simulatedState);

    return notation;
  }

  // Load / Export state with FEN representation
  getFen() {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    let fen = [];

    // 1. Board positions
    for (let r = 0; r < 8; r++) {
      let rowStr = '';
      let emptyCount = 0;
      for (let c = 0; c < 8; c++) {
        const piece = this.board[r][c];
        if (!piece) {
          emptyCount++;
        } else {
          if (emptyCount > 0) {
            rowStr += emptyCount;
            emptyCount = 0;
          }
          const char = piece[1] === 'p' ? 'p' : piece[1];
          const finalChar = piece[0] === 'w' ? char.toUpperCase() : char.toLowerCase();
          rowStr += finalChar;
        }
      }
      if (emptyCount > 0) {
        rowStr += emptyCount;
      }
      fen.push(rowStr);
    }
    let fenStr = fen.join('/');

    // 2. Active player
    fenStr += ` ${this.turn}`;

    // 3. Castling rights
    let castling = '';
    if (this.castlingRights.w.kingSide) castling += 'K';
    if (this.castlingRights.w.queenSide) castling += 'Q';
    if (this.castlingRights.b.kingSide) castling += 'k';
    if (this.castlingRights.b.queenSide) castling += 'q';
    fenStr += ` ${castling || '-'}`;

    // 4. En Passant target square
    if (this.enPassantSquare) {
      const epSquareName = files[this.enPassantSquare.c] + ranks[this.enPassantSquare.r];
      fenStr += ` ${epSquareName}`;
    } else {
      fenStr += ' -';
    }

    // 5. Halfmove clock
    fenStr += ` ${this.halfmoveClock}`;

    // 6. Fullmove number
    fenStr += ` ${this.fullmoveNumber}`;

    return fenStr;
  }
}
