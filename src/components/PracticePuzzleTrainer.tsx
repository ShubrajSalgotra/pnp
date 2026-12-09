import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buzz, celebrate } from '../utils/puzzleFx';
import { Chess, type Move, type Square } from 'chess.js';
import type { Arrow } from 'react-chessboard';
import { auth } from '../services/firebase';
import { getPracticeStats, recordPracticeResult } from '../services/practiceService';
import { stockfishService } from '../services/stockfishService';
import type { PracticePuzzle } from '../types/practice';
import { ChessboardView, type ChessArrow } from './chess/ChessboardView';
import { useChessSounds } from '../hooks/useChessSounds';
import {
  BarChart3,
  CheckCircle2,
  Clock3,
  CircleX,
  Lightbulb,
  ScanSearch,
  Undo2,
  X,
} from 'lucide-react';

export type BoardThemeId = 'purple' | 'classic' | 'forest' | 'wood' | 'gold';

export interface BoardThemeConfig {
  id: BoardThemeId;
  name: string;
  subtitle: string;
  requiredCoins: number;
  lightColor: string;
  darkColor: string;
}

export const AVAILABLE_BOARD_THEMES: BoardThemeConfig[] = [
  {
    id: 'purple',
    name: 'Royal Amethyst',
    subtitle: 'Signature vibrant purple',
    requiredCoins: 0,
    lightColor: '#9ea4f6',
    darkColor: '#554de0',
  },
  {
    id: 'classic',
    name: 'Tournament Green',
    subtitle: 'Classic championship match',
    requiredCoins: 0,
    lightColor: '#eeeed2',
    darkColor: '#769656',
  },
  {
    id: 'forest',
    name: 'Emerald Forest',
    subtitle: 'Deep woodland & mint',
    requiredCoins: 400,
    lightColor: '#dee7d9',
    darkColor: '#2d6a4f',
  },
  {
    id: 'wood',
    name: 'Master Walnut',
    subtitle: 'Handcrafted wood finish',
    requiredCoins: 600,
    lightColor: '#f0d9b5',
    darkColor: '#b58863',
  },
  {
    id: 'gold',
    name: 'Obsidian Gold',
    subtitle: 'Grandmaster luxury gold',
    requiredCoins: 800,
    lightColor: '#fef3c7',
    darkColor: '#854d0e',
  },
];

interface PracticePuzzleTrainerProps {
  puzzle: PracticePuzzle;
  puzzleNumber: number;
  totalPuzzles: number;
  hasNextPuzzle: boolean;
  onBack: () => void;
  onNext: () => void;
}

type PuzzleMoveSnapshot = {
  fen: string;
  solutionIndex: number;
  lastMove: { from: string; to: string; toTint?: string } | null;
};

type PuzzleMoveFeedback = {
  status: 'wrong' | 'correct';
  message: string;
};

type EngineCandidate = {
  moveUci: string;
  san: string;
  evaluation: number;
  depth: number;
  /** The engine's whole line, as UCI and as readable moves. */
  pvUci: string[];
  pvSan: string[];
};

/** "Black clearly better", "Equal", "White mates in 3"... from a white-centred score in centipawns. */
function describeScore(evaluation: number): string {
  if (Math.abs(evaluation) >= 99000) {
    const moves = Math.max(1, Math.round((100000 - Math.abs(evaluation)) / 100));
    return `${evaluation > 0 ? 'White' : 'Black'} mates in ${moves}`;
  }
  const size = Math.abs(evaluation);
  if (size < 25) return 'Equal';
  const side = evaluation > 0 ? 'White' : 'Black';
  if (size < 80) return `${side} slightly better`;
  if (size < 200) return `${side} better`;
  return `${side} clearly better`;
}

const formatScore = (evaluation: number) =>
  Math.abs(evaluation) >= 99000
    ? `M${Math.max(1, Math.round((100000 - Math.abs(evaluation)) / 100))}`
    : `${evaluation > 0 ? '+' : ''}${(evaluation / 100).toFixed(1)}`;

const PracticePuzzleTrainer: React.FC<PracticePuzzleTrainerProps> = ({
  puzzle,
  puzzleNumber: _puzzleNumber,
  hasNextPuzzle: _hasNextPuzzle,
  onBack,
  onNext,
}) => {
  const { playMove: playSoundMove, playCapture, playCheck, playWrong } = useChessSounds();

  const [game, setGame] = useState(() => new Chess(puzzle.fen));
  const [boardOrientation, setBoardOrientation] = useState<'white' | 'black'>(
    puzzle.toMove === 'black' ? 'black' : 'white'
  );
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<{ from: string; to: string; toTint?: string } | null>(
    null
  );
  const [solutionIndex, setSolutionIndex] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0); // 0 = none, 1 = text hint, 2 = show move arrow
  const [hintMessage, setHintMessage] = useState('');
  const [moveFeedback, setMoveFeedback] = useState<PuzzleMoveFeedback | null>(null);
  const [drawnLineArrows, setDrawnLineArrows] = useState<Arrow[]>([]);
  const [wrongMoveSignal, setWrongMoveSignal] = useState(0);
  const [arrowResetKey, setArrowResetKey] = useState(0);
  const [isAnalyzingLine, setIsAnalyzingLine] = useState(false);
  const [lineAnalysisMessage, setLineAnalysisMessage] = useState('');
  const [isOpponentThinking, setIsOpponentThinking] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isAnalysisMode, setIsAnalysisMode] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [selectedTimerSeconds, setSelectedTimerSeconds] = useState<number | null>(null);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMenuOpen, setTimerMenuOpen] = useState(false);
  const [engineCandidates, setEngineCandidates] = useState<EngineCandidate[]>([]);
  /** The position the engine lines belong to. */
  const [engineRootFen, setEngineRootFen] = useState('');
  const redoRef = useRef<PuzzleMoveSnapshot[]>([]);
  const [redoLength, setRedoLength] = useState(0);
  const lineTimerRef = useRef<number | undefined>(undefined);
  /** A line being previewed on hover; the real position is untouched. */
  const [preview, setPreview] = useState<{ fen: string; from: string; to: string } | null>(null);
  const previewTimerRef = useRef<number | undefined>(undefined);
  const [isAnalyzingPosition, setIsAnalyzingPosition] = useState(false);
  const [engineAnalysisMessage, setEngineAnalysisMessage] = useState('');
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [isMuted] = useState(false);

  // Coins & Theme unlock milestones (0, 400, 600, 800)
  const [totalCoins, setTotalCoins] = useState<number>(() => {
    try {
      const savedCoins = localStorage.getItem('pnp_practice_coins');
      if (savedCoins) {
        const parsed = parseInt(savedCoins, 10);
        if (!isNaN(parsed) && parsed >= 0) return parsed;
      }
      const savedXp = localStorage.getItem('pnp_practice_xp');
      if (savedXp) {
        const parsed = parseInt(savedXp, 10);
        if (!isNaN(parsed) && parsed >= 0) return parsed;
      }
    } catch {
      // ignore
    }
    return 25; // Default starter coins
  });

  const [selectedTheme] = useState<BoardThemeId>(() => {
    try {
      const saved = localStorage.getItem('pnp_board_theme');
      if (saved && ['purple', 'classic', 'forest', 'wood', 'gold'].includes(saved)) {
        return saved as BoardThemeId;
      }
    } catch {
      // ignore
    }
    return 'purple';
  });

  const opponentTimerRef = useRef<number | null>(null);
  const resultSavedRef = useRef(false);
  const completedRewardedRef = useRef(false);
  const engineRequestIdRef = useRef(0);
  const positionAnalysisRequestIdRef = useRef(0);
  const moveHistoryRef = useRef<PuzzleMoveSnapshot[]>([]);
  const [moveHistoryLength, setMoveHistoryLength] = useState(0);
  const [practiceStreak, setPracticeStreak] = useState(0);
  const boardWrapRef = useRef<HTMLDivElement>(null);
  const celebratedRef = useRef<string | null>(null);

  // Load user streak and points from Firestore
  useEffect(() => {
    async function loadStats() {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const stats = await getPracticeStats(user.uid);
        if (typeof stats.points === 'number' && stats.points > 0) {
          setTotalCoins(stats.points);
          setPracticeStreak(stats.currentStreak || 0);
          try {
            localStorage.setItem('pnp_practice_coins', stats.points.toString());
            localStorage.setItem('pnp_practice_xp', stats.points.toString());
          } catch {
            // ignore
          }
        }
      } catch (err) {
        console.error('Failed to load practice stats:', err);
      }
    }
    void loadStats();
  }, []);

  // Sync state whenever puzzle changes
  useEffect(() => {
    const chess = new Chess(puzzle.fen);
    setGame(chess);
    setBoardOrientation(puzzle.toMove === 'black' ? 'black' : 'white');
    setSelectedSquare(null);
    setLegalMoves([]);
    setLastMove(null);
    setSolutionIndex(0);
    setWrongAttempts(0);
    setHintsUsed(0);
    setHintStage(0);
    setHintMessage('');
    setMoveFeedback(null);
    setDrawnLineArrows([]);
    setWrongMoveSignal(0);
    setArrowResetKey((prev) => prev + 1);
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');
    moveHistoryRef.current = [];
    setMoveHistoryLength(0);
    setIsOpponentThinking(false);
    setIsCompleted(false);
    positionAnalysisRequestIdRef.current += 1;
    resultSavedRef.current = false;
    completedRewardedRef.current = false;
    engineRequestIdRef.current += 1;

    if (opponentTimerRef.current) {
      window.clearTimeout(opponentTimerRef.current);
    }
    setIsAnalysisMode(false);
    setIsTimedOut(false);
    // A chosen time starts counting as soon as the puzzle appears.
    setTimeRemainingSeconds(selectedTimerSeconds);
    setIsTimerRunning(selectedTimerSeconds !== null);
    setEngineCandidates([]);
    setIsAnalyzingPosition(false);
    setEngineAnalysisMessage('');
    setPointsEarned(null);
    // Picking a new time must not restart the puzzle, so the time is deliberately not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puzzle]);

  const pickTimer = (seconds: number | null) => {
    setSelectedTimerSeconds(seconds);
    setTimeRemainingSeconds(seconds);
    setIsTimerRunning(seconds !== null && !isCompleted);
    setTimerMenuOpen(false);
  };

  useEffect(() => {
    if (!timerMenuOpen) return;
    const close = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('[data-timer-menu]')) setTimerMenuOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [timerMenuOpen]);

  useEffect(() => {
    if (!isTimerRunning) return;

    const timerId = window.setInterval(() => {
      setTimeRemainingSeconds((remaining) => {
        if (remaining === null) return null;
        return Math.max(remaining - 1, 0);
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isTimerRunning]);

  useEffect(() => {
    if (!isTimerRunning || timeRemainingSeconds !== 0) return;
    setIsTimerRunning(false);
    setIsTimedOut(true);
    setIsAnalysisMode(true);
  }, [isTimerRunning, timeRemainingSeconds]);

  useEffect(() => {
    if (isCompleted || isTimedOut) {
      setIsTimerRunning(false);
    }
  }, [isCompleted, isTimedOut]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (opponentTimerRef.current) {
        window.clearTimeout(opponentTimerRef.current);
      }
      engineRequestIdRef.current += 1;
      positionAnalysisRequestIdRef.current += 1;
    };
  }, []);

  // Save results to Firestore
  const saveCompletedPuzzle = useCallback(
    async (attempts: number, hints: number) => {
      if (resultSavedRef.current) return;
      const user = auth.currentUser;
      if (!user) return;

      resultSavedRef.current = true;
      try {
        const result = await recordPracticeResult(user.uid, puzzle, attempts, hints);
        setPointsEarned(result.pointsEarned);
        if (result.stats?.points) {
          setTotalCoins(result.stats.points);
          try {
            localStorage.setItem('pnp_practice_coins', result.stats.points.toString());
            localStorage.setItem('pnp_practice_xp', result.stats.points.toString());
          } catch {
            // ignore
          }
        }
      } catch (err) {
        console.error('Error saving practice result:', err);
        resultSavedRef.current = false;
      }
    },
    [puzzle]
  );

  const runEngineAnalysis = useCallback(async (position: Chess) => {
    const requestId = ++positionAnalysisRequestIdRef.current;
    setIsAnalyzingPosition(true);
    setEngineAnalysisMessage('');

    try {
      const candidates = await stockfishService.getCandidateMoves(position.fen(), 14, 3);
      if (requestId !== positionAnalysisRequestIdRef.current) return;

      const positionFen = position.fen();
      const formattedCandidates = candidates.map((candidate) => {
        const candidateGame = new Chess(positionFen);
        const from = candidate.moveUci.slice(0, 2);
        const to = candidate.moveUci.slice(2, 4);
        const promotion = candidate.moveUci[4] || 'q';
        let san = `${from}-${to}`;
        try {
          san = candidateGame.move({ from, to, promotion }).san;
        } catch (error) {
          console.error('Could not format an engine variation:', error);
        }
        // The rest of the engine's line, in readable moves (up to 10 half-moves).
        const lineGame = new Chess(positionFen);
        const pvUci: string[] = [];
        const pvSan: string[] = [];
        for (const uci of candidate.pvUci.slice(0, 10)) {
          try {
            const played = lineGame.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
            pvUci.push(uci);
            pvSan.push(played.san);
          } catch {
            break;
          }
        }
        return { ...candidate, san, pvUci, pvSan };
      });

      setEngineRootFen(positionFen);
      setEngineCandidates(formattedCandidates);
      if (formattedCandidates.length === 0) {
        setEngineAnalysisMessage('The engine found no legal continuations from this position.');
      }
    } catch (error: unknown) {
      if (requestId !== positionAnalysisRequestIdRef.current) return;
      console.error('Puzzle position analysis failed:', error);
      setEngineAnalysisMessage('Engine analysis could not be loaded. Please try again.');
    } finally {
      if (requestId === positionAnalysisRequestIdRef.current) {
        setIsAnalyzingPosition(false);
      }
    }
  }, []);

  // Play opponent response move
  const playOpponentReply = useCallback(
    (currentGame: Chess, nextIndex: number) => {
      const replyUci = puzzle.requiredSolutionUci[nextIndex];
      if (!replyUci) {
        setIsOpponentThinking(false);
        return;
      }

      const from = replyUci.slice(0, 2);
      const to = replyUci.slice(2, 4);
      const promotion = replyUci[4] || 'q';

      const nextGame = new Chess(currentGame.fen());
      try {
        const move = nextGame.move({ from, to, promotion });
        if (move) {
          if (!isMuted) {
            if (move.captured) playCapture();
            else if (nextGame.inCheck()) playCheck();
            else playSoundMove();
          }

          setGame(nextGame);
          setLastMove({ from, to });
          const updatedIndex = nextIndex + 1;
          setSolutionIndex(updatedIndex);

          // Check if solution complete after opponent move
          if (updatedIndex >= puzzle.requiredSolutionUci.length) {
            setIsCompleted(true);
            setIsAnalysisMode(true);
            setMoveFeedback({ status: 'correct', message: 'Puzzle complete! Great sequence.' });
            void runEngineAnalysis(nextGame);
            if (!completedRewardedRef.current) {
              completedRewardedRef.current = true;
              setTotalCoins((prev) => {
                const nextVal = prev + 10;
                try {
                  localStorage.setItem('pnp_practice_coins', nextVal.toString());
                  localStorage.setItem('pnp_practice_xp', nextVal.toString());
                } catch {
                  // ignore
                }
                return nextVal;
              });
            }
            void saveCompletedPuzzle(wrongAttempts, hintsUsed);
          } else {
            setMoveFeedback({ status: 'correct', message: 'Good! Now continue the combination.' });
          }
        }
      } catch (err) {
        console.error('Opponent move execution failed:', err);
      } finally {
        setIsOpponentThinking(false);
      }
    },
    [
      hintsUsed,
      isMuted,
      playCapture,
      playCheck,
      playSoundMove,
      puzzle.requiredSolutionUci,
      runEngineAnalysis,
      saveCompletedPuzzle,
      wrongAttempts,
    ]
  );

  // Move validation logic
  const showWrongMoveFeedback = useCallback(
    (from: string, to: string) => {
      setWrongAttempts((prev) => prev + 1);
      if (!isMuted) playWrong();
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([100, 45, 130]);
      }
      setMoveFeedback({ status: 'wrong', message: 'Try a different move.' });
      setLastMove({ from, to, toTint: 'rgba(239, 68, 68, 0.78)' });
      setSelectedSquare(null);
      setLegalMoves([]);
      setWrongMoveSignal((previous) => previous + 1);
    },
    [isMuted, playWrong]
  );

  const handleMoveAttempt = useCallback(
    (from: string, to: string): boolean => {
      if (isCompleted || isTimedOut || isOpponentThinking) return false;
      if (!isTimerRunning && selectedTimerSeconds !== null) {
        setIsTimerRunning(true);
        setTimeRemainingSeconds(selectedTimerSeconds);
      }

      const expectedUci = puzzle.requiredSolutionUci[solutionIndex];
      if (!expectedUci) return false;

      const expectedFrom = expectedUci.slice(0, 2);
      const expectedTo = expectedUci.slice(2, 4);

      // Check if candidate matches legal rules and solution
      const nextGame = new Chess(game.fen());
      let playedMove: Move | null = null;
      try {
        playedMove = nextGame.move({
          from,
          to,
          promotion: expectedUci[4] || 'q',
        });
      } catch {
        showWrongMoveFeedback(from, to);
        return false;
      }

      if (!playedMove) {
        showWrongMoveFeedback(from, to);
        return false;
      }

      const isCorrect = from === expectedFrom && to === expectedTo;

      if (!isCorrect) {
        showWrongMoveFeedback(from, to);
        return false;
      }

      // Correct move
      engineRequestIdRef.current += 1;
      setIsAnalyzingLine(false);
      setDrawnLineArrows([]);
      setLineAnalysisMessage('');
      setMoveFeedback({
        status: 'correct',
        message: 'Correct move!',
      });
      moveHistoryRef.current = [
        ...moveHistoryRef.current,
        {
          fen: game.fen(),
          solutionIndex,
          lastMove: lastMove?.toTint ? null : lastMove,
        },
      ];
      setMoveHistoryLength(moveHistoryRef.current.length);
      setHintStage(0);
      setHintMessage('');

      if (!isMuted) {
        if (playedMove.captured) playCapture();
        else if (nextGame.inCheck()) playCheck();
        else playSoundMove();
      }

      setGame(nextGame);
      setLastMove({ from, to });
      setSelectedSquare(null);
      setLegalMoves([]);

      const nextIndex = solutionIndex + 1;
      setSolutionIndex(nextIndex);

      if (nextIndex >= puzzle.requiredSolutionUci.length) {
        // Puzzle fully completed!
        setIsCompleted(true);
        setIsAnalysisMode(true);
        setMoveFeedback({ status: 'correct', message: 'Puzzle complete! Great move.' });
        void runEngineAnalysis(nextGame);
        if (!completedRewardedRef.current) {
          completedRewardedRef.current = true;
          setTotalCoins((prev) => {
            const nextVal = prev + 10;
            try {
              localStorage.setItem('pnp_practice_coins', nextVal.toString());
              localStorage.setItem('pnp_practice_xp', nextVal.toString());
            } catch {
              // ignore
            }
            return nextVal;
          });
        }
        void saveCompletedPuzzle(wrongAttempts, hintsUsed);
        return true;
      }

      // Correct move, now opponent replies
      setMoveFeedback({ status: 'correct', message: 'Correct! Your opponent is responding…' });
      setIsOpponentThinking(true);

      if (opponentTimerRef.current) {
        window.clearTimeout(opponentTimerRef.current);
      }
      opponentTimerRef.current = window.setTimeout(() => {
        playOpponentReply(nextGame, nextIndex);
      }, 420);

      return true;
    },
    [
      game,
      hintsUsed,
      isCompleted,
      isMuted,
      isOpponentThinking,
      isTimedOut,
      isTimerRunning,
      selectedTimerSeconds,
      playCapture,
      playCheck,
      showWrongMoveFeedback,
      playOpponentReply,
      playSoundMove,
      lastMove,
      puzzle.requiredSolutionUci,
      runEngineAnalysis,
      saveCompletedPuzzle,
      solutionIndex,
      wrongAttempts,
    ]
  );

  // Square click selection
  const handleSquareClick = useCallback(
    (square: string) => {
      if (isAnalysisMode) {
        const currentPiece = game.get(square as Square);
        if (!selectedSquare) {
          if (currentPiece) {
            setSelectedSquare(square);
            const moves = game.moves({ square: square as Square, verbose: true });
            setLegalMoves(moves.map((move) => move.to));
          }
          return;
        }

        if (currentPiece && !legalMoves.includes(square)) {
          if (square === selectedSquare) {
            setSelectedSquare(null);
            setLegalMoves([]);
          } else {
            setSelectedSquare(square);
            const moves = game.moves({ square: square as Square, verbose: true });
            setLegalMoves(moves.map((move) => move.to));
          }
          return;
        }

        const nextGame = new Chess(game.fen());
        let move: Move | null = null;
        try {
          move = nextGame.move({ from: selectedSquare, to: square, promotion: 'q' });
        } catch {
          return;
        }
        if (!move) return;

        moveHistoryRef.current = [
          ...moveHistoryRef.current,
          {
            fen: game.fen(),
            solutionIndex,
            lastMove: lastMove?.toTint ? null : lastMove,
          },
        ];
        setMoveHistoryLength(moveHistoryRef.current.length);
        redoRef.current = [];
        setRedoLength(0);
        setGame(nextGame);
        setLastMove({ from: move.from, to: move.to });
        setSelectedSquare(null);
        setLegalMoves([]);
        setDrawnLineArrows([]);
        setEngineCandidates([]);
        setEngineAnalysisMessage('Analyze this position to refresh the engine variations.');
        positionAnalysisRequestIdRef.current += 1;
        setIsAnalyzingPosition(false);
        return;
      }

      if (isCompleted || isTimedOut || isOpponentThinking) return;

      const currentPiece = game.get(square as Square);
      const studentColor = puzzle.toMove === 'white' ? 'w' : 'b';

      if (currentPiece && currentPiece.color === studentColor) {
        setMoveFeedback(null);
        if (lastMove?.toTint) setLastMove(null);
      }

      if (!selectedSquare) {
        if (currentPiece && currentPiece.color === studentColor) {
          setSelectedSquare(square);
          const moves = game.moves({ square: square as Square, verbose: true });
          setLegalMoves(moves.map((m) => m.to));
        }
        return;
      }

      // If clicking own piece again, switch selection
      if (currentPiece && currentPiece.color === studentColor) {
        if (square === selectedSquare) {
          setSelectedSquare(null);
          setLegalMoves([]);
        } else {
          setSelectedSquare(square);
          const moves = game.moves({ square: square as Square, verbose: true });
          setLegalMoves(moves.map((m) => m.to));
        }
        return;
      }

      handleMoveAttempt(selectedSquare, square);
    },
    [
      game,
      handleMoveAttempt,
      isAnalysisMode,
      isCompleted,
      isOpponentThinking,
      isTimedOut,
      legalMoves,
      lastMove,
      puzzle.toMove,
      selectedSquare,
      solutionIndex,
    ]
  );

  // Expected move coordinates for hints/arrows
  const currentExpectedUci = puzzle.requiredSolutionUci[solutionIndex];
  const hintFromSquare = currentExpectedUci ? currentExpectedUci.slice(0, 2) : null;
  const hintToSquare = currentExpectedUci ? currentExpectedUci.slice(2, 4) : null;

  const invalidateLineAnalysis = useCallback(() => {
    engineRequestIdRef.current += 1;
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');
  }, []);

  const handleArrowsChange = useCallback(
    (arrows: Arrow[]) => {
      setDrawnLineArrows(arrows);
      invalidateLineAnalysis();
    },
    [invalidateLineAnalysis]
  );

  const handleHintClick = () => {
    if (isCompleted || isOpponentThinking) return;

    engineRequestIdRef.current += 1;
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');

    if (hintStage === 0) {
      setHintsUsed((prev) => prev + 1);
      setHintStage(1);
      setHintMessage(
        puzzle.hint1 ||
          puzzle.hint2 ||
          `Look for a move starting from ${hintFromSquare?.toUpperCase() || 'the key square'}.`
      );
    } else {
      setHintStage(2);
      setHintMessage(
        `The solution starts with ${hintFromSquare?.toUpperCase()} to ${hintToSquare?.toUpperCase()}. Play the move!`
      );
    }
  };

  const handleClearLine = () => {
    engineRequestIdRef.current += 1;
    setDrawnLineArrows([]);
    setArrowResetKey((prev) => prev + 1);
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');
  };

  const hidePreview = () => {
    window.clearTimeout(previewTimerRef.current);
    setPreview(null);
  };

  /** Shows the line up to a move, one move after another. */
  const showPreview = (lineIndex: number, upTo: number) => {
    const line = engineCandidates[lineIndex];
    if (!line || engineRootFen !== game.fen()) return;
    window.clearTimeout(previewTimerRef.current);
    const steps: { fen: string; from: string; to: string }[] = [];
    const walker = new Chess(engineRootFen);
    for (const uci of line.pvUci.slice(0, upTo + 1)) {
      const move = walker.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
      steps.push({ fen: walker.fen(), from: move.from, to: move.to });
    }
    let index = 0;
    const next = () => {
      setPreview(steps[index]);
      index += 1;
      if (index < steps.length) previewTimerRef.current = window.setTimeout(next, 200);
    };
    next();
  };

  useEffect(() => {
    // Any change to the real position ends a preview.
    window.clearTimeout(previewTimerRef.current);
    setPreview(null);
  }, [game]);

  /** Walks the board along one of the engine's lines, one move at a time. */
  const playLine = (lineIndex: number, upTo: number) => {
    const line = engineCandidates[lineIndex];
    if (!line || engineRootFen !== game.fen()) return;
    window.clearTimeout(lineTimerRef.current);
    hidePreview();

    const steps: { fen: string; from: string; to: string }[] = [];
    const walker = new Chess(engineRootFen);
    for (const uci of line.pvUci.slice(0, upTo + 1)) {
      const move = walker.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
      steps.push({ fen: walker.fen(), from: move.from, to: move.to });
    }

    redoRef.current = [];
    setRedoLength(0);
    setSelectedSquare(null);
    setLegalMoves([]);
    setEngineCandidates([]);
    setDrawnLineArrows([]);
    positionAnalysisRequestIdRef.current += 1;

    let previousFen = engineRootFen;
    let previousMove = lastMove;
    let index = 0;
    const next = () => {
      const step = steps[index];
      moveHistoryRef.current = [...moveHistoryRef.current, { fen: previousFen, solutionIndex, lastMove: previousMove?.toTint ? null : previousMove }];
      setMoveHistoryLength(moveHistoryRef.current.length);
      previousFen = step.fen;
      previousMove = { from: step.from, to: step.to };
      setGame(new Chess(step.fen));
      setLastMove(previousMove);
      index += 1;
      if (index < steps.length) lineTimerRef.current = window.setTimeout(next, 280);
    };
    next();
  };

  const handleRedo = () => {
    const nextPosition = redoRef.current.pop();
    if (!nextPosition) return;
    moveHistoryRef.current = [...moveHistoryRef.current, { fen: game.fen(), solutionIndex, lastMove: lastMove?.toTint ? null : lastMove }];
    setMoveHistoryLength(moveHistoryRef.current.length);
    setRedoLength(redoRef.current.length);
    setGame(new Chess(nextPosition.fen));
    setLastMove(nextPosition.lastMove);
    setSelectedSquare(null);
    setLegalMoves([]);
    setEngineCandidates([]);
  };

  const handleUndo = () => {
    window.clearTimeout(lineTimerRef.current);
    const previousPosition = moveHistoryRef.current.pop();
    if (!previousPosition) return;
    const wasAnalysisMode = isAnalysisMode;
    if (wasAnalysisMode) {
      redoRef.current = [...redoRef.current, { fen: game.fen(), solutionIndex, lastMove: lastMove?.toTint ? null : lastMove }];
      setRedoLength(redoRef.current.length);
    }

    if (opponentTimerRef.current) {
      window.clearTimeout(opponentTimerRef.current);
      opponentTimerRef.current = null;
    }

    engineRequestIdRef.current += 1;
    positionAnalysisRequestIdRef.current += 1;
    setGame(new Chess(previousPosition.fen));
    setSolutionIndex(previousPosition.solutionIndex);
    setLastMove(previousPosition.lastMove);
    setSelectedSquare(null);
    setLegalMoves([]);
    setIsOpponentThinking(false);
    if (!wasAnalysisMode) setIsCompleted(false);
    setHintStage(0);
    setHintMessage('');
    setMoveFeedback(null);
    setDrawnLineArrows([]);
    setArrowResetKey((prev) => prev + 1);
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');
    setEngineCandidates([]);
    setEngineAnalysisMessage('Analyze this position to refresh the engine variations.');
    setIsAnalyzingPosition(false);
    setMoveHistoryLength(moveHistoryRef.current.length);
  };

  const handleReset = () => {
    if (opponentTimerRef.current) {
      window.clearTimeout(opponentTimerRef.current);
      opponentTimerRef.current = null;
    }
    engineRequestIdRef.current += 1;
    positionAnalysisRequestIdRef.current += 1;
    setGame(new Chess(puzzle.fen));
    setSelectedSquare(null);
    setLegalMoves([]);
    setLastMove(null);
    setSolutionIndex(0);
    setHintStage(0);
    setHintMessage('');
    setMoveFeedback(null);
    setDrawnLineArrows([]);
    setArrowResetKey((prev) => prev + 1);
    setIsAnalyzingLine(false);
    setLineAnalysisMessage('');
    moveHistoryRef.current = [];
    setMoveHistoryLength(0);
    setIsOpponentThinking(false);
    setIsCompleted(false);
    setIsAnalysisMode(false);
    setIsTimedOut(false);
    setTimeRemainingSeconds(selectedTimerSeconds);
    setIsTimerRunning(selectedTimerSeconds !== null);
    setEngineCandidates([]);
    setIsAnalyzingPosition(false);
    setEngineAnalysisMessage('');
  };

  // Hint arrows are overlays; user-drawn arrows stay in the board's internal arrow state.
  const customArrows = useMemo((): ChessArrow[] => {
    const arrows: ChessArrow[] = [];
    if (hintStage === 2 && hintFromSquare && hintToSquare) {
      arrows.push({ startSquare: hintFromSquare, endSquare: hintToSquare, color: '#34d399' });
    }
    // In analysis, the engine's best move is always drawn.
    const best = engineCandidates[0];
    if (isAnalysisMode && best && engineRootFen === game.fen()) {
      arrows.push({ startSquare: best.moveUci.slice(0, 2), endSquare: best.moveUci.slice(2, 4), color: 'rgba(34, 197, 94, 0.85)' });
    }
    return arrows;
  }, [engineCandidates, engineRootFen, game, hintFromSquare, hintStage, hintToSquare, isAnalysisMode]);

  const handleAnalyzeLine = async () => {
    if (isCompleted || isOpponentThinking || isAnalyzingLine) return;

    if (drawnLineArrows.length === 0) {
      setLineAnalysisMessage('Draw a move line on the board first.');
      return;
    }

    const analysisGame = new Chess(game.fen());
    const lineUci: string[] = [];
    const lineSan: string[] = [];

    try {
      drawnLineArrows.forEach(({ startSquare, endSquare }) => {
        const move = analysisGame.move({
          from: startSquare as Square,
          to: endSquare as Square,
          promotion: 'q',
        });
        lineUci.push(`${move.from}${move.to}${move.promotion || ''}`);
        lineSan.push(move.san);
      });
    } catch {
      setLineAnalysisMessage('That arrow line is not a legal sequence from this position.');
      return;
    }

    const requestId = ++engineRequestIdRef.current;
    const finalFen = analysisGame.fen();
    setLineAnalysisMessage('');
    setIsAnalyzingLine(true);

    try {
      const { evaluation } = await stockfishService.evaluatePosition(finalFen, 12);
      if (requestId !== engineRequestIdRef.current) return;

      const expectedLine = puzzle.requiredSolutionUci.slice(
        solutionIndex,
        solutionIndex + lineUci.length
      );
      const followsSolution =
        expectedLine.length === lineUci.length &&
        lineUci.every((move, index) => move === expectedLine[index]);
      let positionEvaluation: string;

      if (Math.abs(evaluation) >= 99000) {
        const mateIn =
          evaluation > 0
            ? Math.max(1, Math.round((100000 - evaluation) / 100))
            : Math.max(1, Math.round((-100000 - evaluation) / 100));
        positionEvaluation = `The position leads to mate in ${mateIn} for ${
          evaluation > 0 ? 'White' : 'Black'
        }.`;
      } else if (Math.abs(evaluation) < 25) {
        positionEvaluation = 'The position is roughly equal.';
      } else {
        positionEvaluation = `${evaluation > 0 ? 'White' : 'Black'} is ahead by about ${(
          Math.abs(evaluation) / 100
        ).toFixed(1)} pawns after this line.`;
      }

      setLineAnalysisMessage(
        `Your line: ${lineSan.join(' ')}. ${
          followsSolution
            ? 'It matches the puzzle solution so far.'
            : 'It does not match the puzzle solution.'
        } ${positionEvaluation}`
      );
    } catch (error: unknown) {
      if (requestId !== engineRequestIdRef.current) return;
      console.error('Puzzle line analysis failed:', error);
      setLineAnalysisMessage('This line could not be analyzed right now. Please try again.');
    } finally {
      if (requestId === engineRequestIdRef.current) {
        setIsAnalyzingLine(false);
      }
    }
  };

  // Custom square styles for hints
  const hintSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};
    if (hintStage >= 1 && hintFromSquare) {
      styles[hintFromSquare] = {
        backgroundColor: 'rgba(56, 189, 248, 0.45)',
        boxShadow: 'inset 0 0 10px rgba(14, 165, 233, 0.85)',
      };
    }
    if (hintStage === 2 && hintToSquare) {
      styles[hintToSquare] = {
        backgroundColor: 'rgba(52, 211, 153, 0.45)',
        boxShadow: 'inset 0 0 10px rgba(16, 185, 129, 0.85)',
      };
    }
    return styles;
  }, [hintFromSquare, hintStage, hintToSquare]);

  const wrongMoveSquareStyles = useMemo(() => {
    if (moveFeedback?.status !== 'wrong' || !lastMove) return {};
    const style: React.CSSProperties = {
      backgroundColor: 'rgba(239, 68, 68, 0.62)',
      boxShadow: 'inset 0 0 0 4px rgba(220, 38, 38, 0.95), inset 0 0 22px rgba(239, 68, 68, 0.8)',
    };
    return {
      [lastMove.from]: style,
      [lastMove.to]: style,
    };
  }, [lastMove, moveFeedback]);

  const legalTargets = useMemo(() => {
    return legalMoves.map((to) => ({
      to,
      isCapture: Boolean(game.get(to as Square)),
    }));
  }, [game, legalMoves]);
  const formattedTimeRemaining =
    timeRemainingSeconds === null
      ? null
      : `${Math.floor(timeRemainingSeconds / 60)}:${String(timeRemainingSeconds % 60).padStart(2, '0')}`;

  // Wrong move: shake and buzz. Solved: confetti and coins flying to the counter.
  useEffect(() => {
    if (wrongMoveSignal > 0) buzz(boardWrapRef.current);
  }, [wrongMoveSignal]);
  useEffect(() => {
    if (!isCompleted || isTimedOut || celebratedRef.current === puzzle.puzzleId) return;
    celebratedRef.current = puzzle.puzzleId;
    setPracticeStreak((value) => (wrongAttempts === 0 ? value + 1 : value));
    celebrate(boardWrapRef.current, pointsEarned ?? 10);
    // pointsEarned arrives later from the server; the first value is enough for the effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCompleted, isTimedOut, puzzle.puzzleId]);

  const analysisFen = game.fen();
  useEffect(() => {
    if (!isAnalysisMode) return;
    const timer = window.setTimeout(() => void runEngineAnalysis(new Chess(analysisFen)), 350);
    return () => window.clearTimeout(timer);
  }, [analysisFen, isAnalysisMode, runEngineAnalysis]);

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Main Grid: Prominent Board on Left, Minimalist Card on Right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        {/* Left: The Chessboard */}
        <div>
          <div className="relative" ref={boardWrapRef}>
            <ChessboardView
              fen={preview ? preview.fen : game.fen()}
              boardOrientation={boardOrientation}
              isInteractive={
                !preview && !isOpponentThinking && (isAnalysisMode || (!isCompleted && !isTimedOut))
              }
              allowPieceDragging={false}
              onPieceClick={handleSquareClick}
              onSquareClick={handleSquareClick}
              onArrowsChange={handleArrowsChange}
              allowDrawingArrows={true}
              clearArrowsOnClick={true}
              arrowResetKey={arrowResetKey}
              lastMove={preview ? { from: preview.from, to: preview.to } : lastMove}
              selectedSquare={selectedSquare}
              legalTargets={legalTargets}
              customArrows={preview ? [] : customArrows}
              customSquareStyles={{ ...hintSquareStyles, ...wrongMoveSquareStyles }}
              showNotation={true}
              showExternalCoordinates={false}
              theme={selectedTheme}
              className="lg:max-w-[min(860px,calc(100vh-6rem))]"
            />
            {wrongMoveSignal > 0 && (
              <div
                key={wrongMoveSignal}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-rose-500/30 puzzle-wrong-flash"
              />
            )}
          </div>
        </div>

        {/* Right: Minimalist Controls, Coin Card & Theme Unlocker */}
        <div className="space-y-4">
          {/* Who moves, and the numbers that matter */}
          <div className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${puzzle.toMove !== 'black' ? 'bg-white ring-1 ring-slate-200 dark:bg-white/10 dark:ring-white/15' : 'bg-slate-900 text-white dark:bg-black'}`}>
            <span className={`h-6 w-6 shrink-0 rounded-full ${puzzle.toMove !== 'black' ? 'border-2 border-slate-300 bg-white' : 'border-2 border-white/30 bg-slate-950'}`} />
            <div>
              <p className="text-base font-bold">{puzzle.toMove !== 'black' ? 'White' : 'Black'} to move</p>
              <p className={`text-xs ${puzzle.toMove !== 'black' ? 'text-slate-500 dark:text-white/60' : 'text-white/60'}`}>
                {isCompleted ? 'Solved. Play on to explore with the engine.' : 'Find the best move. Right-click and drag to draw arrows.'}
              </p>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              {!isCompleted && !isAnalysisMode && !isTimedOut && (
                <div className="relative" data-timer-menu>
                  <button
                    type="button"
                    onClick={() => setTimerMenuOpen((open) => !open)}
                    aria-label="Set a timer"
                    aria-expanded={timerMenuOpen}
                    title="Timer"
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold tabular-nums ring-1 transition ${
                      puzzle.toMove !== 'black'
                        ? 'bg-slate-50 text-slate-700 ring-slate-200 hover:bg-slate-100 dark:bg-white/10 dark:text-white dark:ring-white/15'
                        : 'bg-white/10 text-white ring-white/20 hover:bg-white/20'
                    } ${isTimerRunning && (timeRemainingSeconds ?? 99) <= 10 ? '!text-rose-500' : ''}`}
                  >
                    <Clock3 className="h-[18px] w-[18px]" />
                    {isTimerRunning && formattedTimeRemaining}
                  </button>
                  {timerMenuOpen && (
                    <div className="absolute right-0 top-11 z-30 w-44 rounded-2xl border border-slate-200 bg-white p-2 text-slate-800 shadow-2xl dark:border-white/10 dark:bg-slate-900 dark:text-white">
                      <p className="px-2 pb-1 pt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Timer</p>
                      {([
                        { label: 'Off', seconds: null },
                        { label: '1 minute', seconds: 60 },
                        { label: '3 minutes', seconds: 180 },
                        { label: '5 minutes', seconds: 300 },
                      ] as const).map(({ label, seconds }) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() => pickTimer(seconds)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-white/10 ${
                            selectedTimerSeconds === seconds ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200' : ''
                          }`}
                        >
                          {label}
                          {selectedTimerSeconds === seconds && <span aria-hidden="true">✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <span
                data-coin-target
                title="Your coins"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-extrabold tabular-nums text-amber-800 ring-1 ring-amber-300"
              >
                <span aria-hidden="true">🪙</span>
                {totalCoins}
              </span>
            </div>
          </div>
          <div className={`grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white text-center dark:divide-white/10 dark:border-white/10 dark:bg-white/5 ${isAnalysisMode ? "hidden" : "grid"}`}>
            <div className="px-2 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/50">Rating</p>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums text-slate-900 dark:text-white">{puzzle.estRating}</p>
            </div>
            <div className="px-2 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/50">Streak</p>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums text-orange-600">🔥 {practiceStreak}</p>
            </div>
            <div className="px-2 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/50">Reward</p>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">+{pointsEarned ?? 10}</p>
            </div>
          </div>

          {/* Puzzle controls */}
          {!isCompleted && !isTimedOut ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={moveHistoryLength === 0}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                title="Go back one solution step"
              >
                <Undo2 className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleHintClick}
                disabled={isOpponentThinking || hintStage === 2}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <Lightbulb className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                <span>{hintStage === 0 ? 'Hint' : hintStage === 1 ? 'Show Move' : 'Move Shown'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleAnalyzeLine()}
                disabled={isOpponentThinking || isAnalyzingLine}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 shadow-xs transition hover:bg-emerald-100 disabled:cursor-wait disabled:opacity-60 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200 dark:hover:bg-emerald-400/15"
              >
                <BarChart3 className="h-4 w-4" />
                <span>{isAnalyzingLine ? 'Analyzing line…' : 'Analyze line'}</span>
              </button>
              {drawnLineArrows.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearLine}
                  disabled={isAnalyzingLine}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-600 shadow-xs transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
                  title="Clear your drawn line"
                >
                  <X className="h-4 w-4" />
                  <span>Clear line</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 animate-in fade-in duration-300">
              <button
                type="button"
                onClick={handleUndo}
                disabled={moveHistoryLength === 0}
                title="Go back one solution step"
                className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 text-slate-700 shadow-md transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
              >
                <Undo2 className="h-4 w-4" />
                <span className="text-sm font-semibold">Back</span>
              </button>

              {/* Reset/Inspect Icon Button */}
              <button
                type="button"
                onClick={handleReset}
                title={isTimedOut ? 'Try this puzzle again' : 'Reset puzzle position'}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 transition cursor-pointer shadow-md"
              >
                <ScanSearch className="h-5 w-5" />
              </button>

              {/* Next puzzle CTA */}
              <button
                type="button"
                onClick={onNext}
                className="flex-1 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-6 shadow-lg shadow-indigo-950/20 dark:shadow-indigo-950/40 cursor-pointer transition text-center text-sm"
              >
                Next puzzle
              </button>
            </div>
          )}

          {hintMessage && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm leading-relaxed text-amber-950 shadow-sm dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
              <div className="mb-1 flex items-center gap-2 font-bold">
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{hintStage === 2 ? 'Solution hint' : 'Hint'}</span>
              </div>
              <p>{hintMessage}</p>
            </div>
          )}

          {moveFeedback && (
            <div
              role={moveFeedback.status === 'wrong' ? 'alert' : 'status'}
              aria-live={moveFeedback.status === 'wrong' ? 'assertive' : 'polite'}
              className={`rounded-xl border p-3.5 text-sm shadow-sm transition-colors ${
                moveFeedback.status === 'wrong'
                  ? 'border-rose-400 bg-rose-50 text-rose-950 shadow-md shadow-rose-900/15 dark:border-rose-400/50 dark:bg-rose-950/50 dark:text-rose-50'
                  : 'border-emerald-200 bg-white text-slate-800 dark:border-emerald-400/25 dark:bg-[#1e2025] dark:text-white'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    moveFeedback.status === 'wrong'
                      ? 'bg-rose-600 text-white shadow-sm dark:bg-rose-500'
                      : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300'
                  }`}
                >
                  {moveFeedback.status === 'wrong' ? (
                    <CircleX className="h-[18px] w-[18px]" />
                  ) : (
                    <CheckCircle2 className="h-[18px] w-[18px]" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-5">
                    {moveFeedback.status === 'wrong' ? 'Oops! Try another move.' : moveFeedback.message}
                  </p>
                  {moveFeedback.status === 'wrong' && (
                    <p className="mt-0.5 text-xs leading-5 text-rose-800 dark:text-rose-100/85">
                      That move isn’t the puzzle answer. Choose a different move.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {isTimedOut && (
            <div
              role="status"
              className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-semibold text-rose-800 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-200"
            >
              Time is up. Your attempt has ended; the board is open for manual analysis.
            </div>
          )}

          {isAnalysisMode && (
            <section aria-label="Engine analysis" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#1e2025]">
              {(() => {
                const lead = engineRootFen === game.fen() ? engineCandidates[0] : undefined;
                const share = lead
                  ? Math.abs(lead.evaluation) >= 99000
                    ? (lead.evaluation > 0 ? 100 : 0)
                    : Math.max(4, Math.min(96, 50 + lead.evaluation / 12))
                  : 50;
                return (
                  <div className="p-3">
                    <div className="relative flex h-9 overflow-hidden rounded-lg bg-slate-900 text-sm font-bold">
                      <div className="h-full bg-amber-50 transition-all duration-500" style={{ width: `${share}%` }} />
                      <span className="absolute inset-0 flex items-center justify-between px-3">
                        <span className="text-slate-700">{lead && lead.evaluation >= 0 ? formatScore(lead.evaluation) : ''}</span>
                        <span className="text-white">{lead && lead.evaluation < 0 ? formatScore(lead.evaluation) : ''}</span>
                      </span>
                    </div>
                    <p className="mt-2 text-center text-base font-extrabold text-slate-900 dark:text-white">
                      {lead ? describeScore(lead.evaluation) : isAnalyzingPosition ? 'Analysing…' : 'Move a piece to analyse'}
                    </p>
                  </div>
                );
              })()}

              <div className="border-t border-slate-100 px-3 py-2 dark:border-white/10">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                  Engine lines <span className="font-medium normal-case tracking-normal">· click a move to play it</span>
                </p>
                {engineRootFen === game.fen() && engineCandidates.length > 0 ? (
                  <ol className="space-y-1">
                    {engineCandidates.map((candidate, lineIndex) => {
                      const root = engineRootFen.split(' ');
                      const blackFirst = root[1] === 'b';
                      const startNumber = Number(root[5]) || 1;
                      return (
                        <li key={`${candidate.moveUci}-${lineIndex}`} className="flex gap-2 rounded-lg px-1 py-1.5 hover:bg-slate-50 dark:hover:bg-white/5">
                          <span
                            className={`mt-0.5 h-fit min-w-[3.2rem] rounded-md px-1.5 py-0.5 text-center font-mono text-sm font-extrabold tabular-nums ${
                              candidate.evaluation >= 0 ? 'bg-amber-50 text-slate-800' : 'bg-slate-800 text-white'
                            }`}
                          >
                            {formatScore(candidate.evaluation)}
                          </span>
                          <span className="flex min-w-0 flex-wrap gap-x-1 text-sm leading-7">
                            {candidate.pvSan.map((san, plyIndex) => {
                              const whiteMove = (plyIndex % 2 === 0) === !blackFirst;
                              const number = startNumber + Math.floor((plyIndex + (blackFirst ? 1 : 0)) / 2);
                              return (
                                <React.Fragment key={plyIndex}>
                                  {(whiteMove || plyIndex === 0) && (
                                    <span className="text-xs text-slate-400">{number}{whiteMove ? '.' : '…'}</span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => playLine(lineIndex, plyIndex)}
                                    onMouseEnter={() => showPreview(lineIndex, plyIndex)}
                                    onMouseLeave={hidePreview}
                                    onFocus={() => showPreview(lineIndex, plyIndex)}
                                    onBlur={hidePreview}
                                    className={`rounded px-1 font-semibold transition hover:bg-emerald-100 hover:text-emerald-900 dark:hover:bg-emerald-400/20 ${
                                      plyIndex === 0 ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-white/70'
                                    }`}
                                  >
                                    {san}
                                  </button>
                                </React.Fragment>
                              );
                            })}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <p className="py-3 text-sm text-slate-500 dark:text-white/55">
                    {isAnalyzingPosition ? 'The engine is thinking…' : engineAnalysisMessage || 'Waiting for the engine…'}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 p-3 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={moveHistoryLength === 0}
                  aria-label="Take back a move"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <Undo2 className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoLength === 0}
                  aria-label="Play the move again"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <Undo2 className="h-5 w-5 -scale-x-100" />
                </button>
                <p className="ml-1 text-xs leading-snug text-slate-500 dark:text-white/55">
                  Move any piece, for either side. Right-click a square to mark it; right-drag to draw an arrow.
                </p>
              </div>
            </section>
          )}

          {(isAnalyzingLine || lineAnalysisMessage) && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-600 shadow-sm dark:border-white/10 dark:bg-[#1e2025] dark:text-white/65"
            >
              {isAnalyzingLine ? 'Analyzing the position after your line…' : lineAnalysisMessage}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PracticePuzzleTrainer;