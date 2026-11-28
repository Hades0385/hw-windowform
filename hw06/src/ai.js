(function (global) {
  'use strict';

  var HW06 = global.HW06 = global.HW06 || {};

  var WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // Center and corners first for better alpha-beta pruning in shift mode.
  var MOVE_ORDER = [4, 0, 2, 6, 8, 1, 3, 5, 7];

  // Exact transposition cache for standard 3x3 Tic-Tac-Toe (<= 5,478 reachable states).
  var standardCache = new Map();

  function isEmptyCell(cell) {
    return cell === null || cell === undefined || cell === '';
  }

  function normalizeBoard(board) {
    var out = new Array(9);
    for (var i = 0; i < 9; i++) {
      var val = Array.isArray(board) ? board[i] : null;
      out[i] = val === 'X' || val === 'O' ? val : null;
    }
    return out;
  }

  function deriveQueueFromBoard(board, symbol) {
    var q = [];
    for (var i = 0; i < 9; i++) {
      if (board[i] === symbol) {
        q.push(i);
      }
    }
    return q;
  }

  function checkWinner(board) {
    if (!Array.isArray(board) || board.length < 9) {
      return { winner: null, line: null };
    }

    for (var i = 0; i < WIN_LINES.length; i++) {
      var line = WIN_LINES[i];
      var a = board[line[0]];
      if ((a === 'X' || a === 'O') && a === board[line[1]] && a === board[line[2]]) {
        return { winner: a, line: [line[0], line[1], line[2]] };
      }
    }

    for (var j = 0; j < 9; j++) {
      if (isEmptyCell(board[j])) {
        return { winner: null, line: null };
      }
    }

    return { winner: 'draw', line: null };
  }

  function getOldestToRemove(queue) {
    if (!Array.isArray(queue) || queue.length < 3) {
      return null;
    }
    return queue[0];
  }

  function simulateMove(board, cellIndex, symbol, mode, queue) {
    var nextBoard = normalizeBoard(board);
    var nextQueue = Array.isArray(queue) ? queue.slice() : [];
    var removedIndex = null;

    if (
      typeof cellIndex !== 'number' ||
      cellIndex < 0 ||
      cellIndex > 8 ||
      Math.floor(cellIndex) !== cellIndex ||
      !isEmptyCell(nextBoard[cellIndex])
    ) {
      return {
        nextBoard: nextBoard,
        nextQueue: nextQueue,
        removedIndex: null
      };
    }

    if (mode === 'shift' && nextQueue.length >= 3) {
      removedIndex = nextQueue.shift();
      if (
        typeof removedIndex === 'number' &&
        removedIndex >= 0 &&
        removedIndex <= 8 &&
        removedIndex !== cellIndex
      ) {
        nextBoard[removedIndex] = null;
      }
    }

    nextBoard[cellIndex] = symbol;
    nextQueue.push(cellIndex);

    return {
      nextBoard: nextBoard,
      nextQueue: nextQueue,
      removedIndex: removedIndex
    };
  }

  function boardKey(board) {
    var s = '';
    for (var i = 0; i < 9; i++) {
      s += board[i] || '-';
    }
    return s;
  }

  function scoreOutcome(outcome, plies) {
    return outcome * (100 - plies);
  }

  function standardMinimax(board, isMaximizing, aiSymbol, playerSymbol) {
    var res = checkWinner(board);
    if (res.winner === aiSymbol) {
      return { outcome: 1, plies: 0 };
    }
    if (res.winner === playerSymbol) {
      return { outcome: -1, plies: 0 };
    }
    if (res.winner === 'draw') {
      return { outcome: 0, plies: 0 };
    }

    var key = aiSymbol + '|' + playerSymbol + '|' + (isMaximizing ? '1' : '0') + '|' + boardKey(board);
    var cached = standardCache.get(key);
    if (cached) {
      return cached;
    }

    var activeSymbol = isMaximizing ? aiSymbol : playerSymbol;
    var bestResult = null;
    var bestScore = isMaximizing ? -Infinity : Infinity;

    for (var i = 0; i < 9; i++) {
      if (!isEmptyCell(board[i])) {
        continue;
      }
      board[i] = activeSymbol;
      var child = standardMinimax(board, !isMaximizing, aiSymbol, playerSymbol);
      board[i] = null;

      var childPlies = child.plies + 1;
      var childScore = scoreOutcome(child.outcome, childPlies);

      if (isMaximizing) {
        if (childScore > bestScore) {
          bestScore = childScore;
          bestResult = { outcome: child.outcome, plies: childPlies };
        }
      } else {
        if (childScore < bestScore) {
          bestScore = childScore;
          bestResult = { outcome: child.outcome, plies: childPlies };
        }
      }
    }

    standardCache.set(key, bestResult);
    return bestResult;
  }

  function evaluateShiftPosition(board, xQueue, oQueue, isMaximizing, aiSymbol, playerSymbol) {
    var aiQueue = aiSymbol === 'O' ? oQueue : xQueue;
    var plQueue = aiSymbol === 'O' ? xQueue : oQueue;
    var aiFading = getOldestToRemove(aiQueue);
    var plFading = getOldestToRemove(plQueue);

    var score = 0;
    var aiLiveThreats = 0;
    var plLiveThreats = 0;

    for (var i = 0; i < WIN_LINES.length; i++) {
      var line = WIN_LINES[i];
      var aiCount = 0;
      var plCount = 0;
      var aiUsesFading = false;
      var plUsesFading = false;

      for (var k = 0; k < 3; k++) {
        var idx = line[k];
        var cell = board[idx];
        if (cell === aiSymbol) {
          aiCount++;
          if (idx === aiFading) {
            aiUsesFading = true;
          }
        } else if (cell === playerSymbol) {
          plCount++;
          if (idx === plFading) {
            plUsesFading = true;
          }
        }
      }

      if (aiCount > 0 && plCount === 0) {
        if (aiCount === 2) {
          if (!aiUsesFading) {
            aiLiveThreats++;
            score += isMaximizing ? 60 : 28;
          } else {
            score += 6;
          }
        } else {
          score += aiUsesFading ? 1 : 5;
        }
      } else if (plCount > 0 && aiCount === 0) {
        if (plCount === 2) {
          if (!plUsesFading) {
            plLiveThreats++;
            score -= !isMaximizing ? 60 : 28;
          } else {
            score -= 6;
          }
        } else {
          score -= plUsesFading ? 1 : 5;
        }
      }
    }

    if (aiLiveThreats >= 2) {
      score += 40;
    }
    if (plLiveThreats >= 2) {
      score -= 40;
    }

    if (board[4] === aiSymbol && aiFading !== 4) {
      score += 8;
    } else if (board[4] === playerSymbol && plFading !== 4) {
      score -= 8;
    }

    return score;
  }

  function shiftSearch(board, xQueue, oQueue, isMaximizing, depth, maxDepth, alpha, beta, aiSymbol, playerSymbol) {
    var res = checkWinner(board);
    if (res.winner === aiSymbol) {
      return 1000 - depth;
    }
    if (res.winner === playerSymbol) {
      return depth - 1000;
    }
    if (res.winner === 'draw') {
      return 0;
    }
    if (depth >= maxDepth) {
      return evaluateShiftPosition(board, xQueue, oQueue, isMaximizing, aiSymbol, playerSymbol);
    }

    var activeSymbol = isMaximizing ? aiSymbol : playerSymbol;
    var activeQueue = activeSymbol === 'X' ? xQueue : oQueue;
    var bestScore = isMaximizing ? -Infinity : Infinity;

    for (var m = 0; m < MOVE_ORDER.length; m++) {
      var cellIndex = MOVE_ORDER[m];
      if (!isEmptyCell(board[cellIndex])) {
        continue;
      }

      var sim = simulateMove(board, cellIndex, activeSymbol, 'shift', activeQueue);
      var nextXQ = activeSymbol === 'X' ? sim.nextQueue : xQueue;
      var nextOQ = activeSymbol === 'O' ? sim.nextQueue : oQueue;

      var score = shiftSearch(
        sim.nextBoard,
        nextXQ,
        nextOQ,
        !isMaximizing,
        depth + 1,
        maxDepth,
        alpha,
        beta,
        aiSymbol,
        playerSymbol
      );

      if (isMaximizing) {
        if (score > bestScore) {
          bestScore = score;
        }
        if (bestScore > alpha) {
          alpha = bestScore;
        }
      } else {
        if (score < bestScore) {
          bestScore = score;
        }
        if (bestScore < beta) {
          beta = bestScore;
        }
      }

      if (beta <= alpha) {
        break;
      }
    }

    return bestScore;
  }

  function getBestMove(board, options) {
    var cleanBoard = normalizeBoard(board);
    var terminal = checkWinner(cleanBoard);
    if (terminal.winner !== null) {
      return -1;
    }

    var opts = options || {};
    var aiSymbol = opts.aiSymbol === 'X' ? 'X' : 'O';
    var playerSymbol = opts.playerSymbol === 'X' || opts.playerSymbol === 'O'
      ? opts.playerSymbol
      : (aiSymbol === 'O' ? 'X' : 'O');
    var mode = opts.mode === 'shift' ? 'shift' : 'standard';

    var emptyCells = [];
    for (var i = 0; i < 9; i++) {
      if (isEmptyCell(cleanBoard[i])) {
        emptyCells.push(i);
      }
    }
    if (emptyCells.length === 0) {
      return -1;
    }

    var bestScore = -Infinity;
    var bestMoves = [];

    if (mode === 'shift') {
      var xQueue = Array.isArray(opts.xQueue)
        ? opts.xQueue.slice()
        : deriveQueueFromBoard(cleanBoard, 'X');
      var oQueue = Array.isArray(opts.oQueue)
        ? opts.oQueue.slice()
        : deriveQueueFromBoard(cleanBoard, 'O');

      // Once both sides have 3 pieces (<= 3 empty cells), deeper search stays very fast.
      var maxDepth = emptyCells.length <= 4 ? 8 : 6;
      var aiQueue = aiSymbol === 'X' ? xQueue : oQueue;

      for (var s = 0; s < emptyCells.length; s++) {
        var cell = emptyCells[s];
        var sim = simulateMove(cleanBoard, cell, aiSymbol, 'shift', aiQueue);
        var nextXQ = aiSymbol === 'X' ? sim.nextQueue : xQueue;
        var nextOQ = aiSymbol === 'O' ? sim.nextQueue : oQueue;

        // Evaluate each root candidate with a full window so tie-breaking is unbiased.
        var shiftScore = shiftSearch(
          sim.nextBoard,
          nextXQ,
          nextOQ,
          false,
          1,
          maxDepth,
          -Infinity,
          Infinity,
          aiSymbol,
          playerSymbol
        );

        if (shiftScore > bestScore) {
          bestScore = shiftScore;
          bestMoves = [cell];
        } else if (shiftScore === bestScore) {
          bestMoves.push(cell);
        }
      }
    } else {
      for (var k = 0; k < emptyCells.length; k++) {
        var move = emptyCells[k];
        cleanBoard[move] = aiSymbol;
        var child = standardMinimax(cleanBoard, false, aiSymbol, playerSymbol);
        cleanBoard[move] = null;

        var stdScore = scoreOutcome(child.outcome, child.plies + 1);
        if (stdScore > bestScore) {
          bestScore = stdScore;
          bestMoves = [move];
        } else if (stdScore === bestScore) {
          bestMoves.push(move);
        }
      }
    }

    if (bestMoves.length === 0) {
      return emptyCells[0];
    }

    var pick = Math.floor(Math.random() * bestMoves.length);
    return bestMoves[pick];
  }

  HW06.AI = {
    WIN_LINES: WIN_LINES.map(function (line) { return line.slice(); }),
    checkWinner: checkWinner,
    getBestMove: getBestMove,
    getOldestToRemove: getOldestToRemove,
    simulateMove: simulateMove
  };
})(typeof window !== 'undefined' ? window : globalThis);
