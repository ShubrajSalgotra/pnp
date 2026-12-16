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
import { ChevronLeft, ChevronRight, Clock3, Lightbulb, RotateCcw } from 'lucide-react';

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
  /** Shown at the top of the right panel (the Practice page puts its tab switch here). */
  topSlot?: React.ReactNode;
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

/** Arrow and score colours of the engine lines, best first. */
const LINE_COLORS = ['#15803d', '#2563eb', '#d97706'];

const PracticePuzzleTrainer: React.FC<PracticePuzzleTrainerProps> = ({
  puzzle,
  puzzleNumber: _puzzleNumber,
  hasNextPuzzle: _hasNextPuzzle,
  onBack,
  onNext,
  topSlot,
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
  const [, setDrawnLineArrows] = useState<Arrow[]>([]);
  const [wrongMoveSignal, setWrongMoveSignal] = useState(0);
  const [arrowResetKey, setArrowResetKey] = useState(0);
  const [, setIsAnalyzingLine] = useState(false);
  const [, setLineAnalysisMessage] = useState('');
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
      const candidates = await stockfishService.getCandidateMoves(position.fen(), 12, 3);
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
        setEngineAnalysisMessage(new Chess(positionFen).isCheckmate() ? 'Checkmate. The game is over.' : 'The engine found no legal continuations from this position.');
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
    if (isAnalysisMode && engineRootFen === game.fen()) {
      // One arrow per engine line, strongest first; drawn weakest first so the best stays on top.
      const drawn = new Set(arrows.map((arrow) => (Array.isArray(arrow) ? '' : arrow.startSquare + arrow.endSquare)));
      for (let index = Math.min(engineCandidates.length, LINE_COLORS.length) - 1; index >= 0; index -= 1) {
        const startSquare = engineCandidates[index].moveUci.slice(0, 2);
        const endSquare = engineCandidates[index].moveUci.slice(2, 4);
        if (drawn.has(startSquare + endSquare)) continue;
        drawn.add(startSquare + endSquare);
        arrows.push({ startSquare, endSquare, color: LINE_COLORS[index] });
      }
    }
    return arrows;
  }, [engineCandidates, engineRootFen, game, hintFromSquare, hintStage, hintToSquare, isAnalysisMode]);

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

  // ---------- floating hint / wrong move, time up, drag and drop, keyboard ----------
  const [hintMenuOpen, setHintMenuOpen] = useState(false);
  const [wrongToast, setWrongToast] = useState(false);

  useEffect(() => {
    if (wrongMoveSignal === 0) return;
    setWrongToast(true);
    const timer = window.setTimeout(() => setWrongToast(false), 1400);
    return () => window.clearTimeout(timer);
  }, [wrongMoveSignal]);

  useEffect(() => {
    if (isTimedOut && !isAnalysisMode) buzz(boardWrapRef.current);
  }, [isTimedOut, isAnalysisMode]);

  useEffect(() => {
    if (!hintMenuOpen) return;
    const close = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('[data-hint-menu]')) setHintMenuOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [hintMenuOpen]);

  const showHint = () => {
    if (isCompleted || isOpponentThinking || isTimedOut) return;
    if (hintStage === 0) setHintsUsed((count) => count + 1);
    if (hintStage < 2) {
      setHintStage(1);
      setHintMessage(
        puzzle.hint1 ||
          puzzle.hint2 ||
          `Look for a move starting from ${hintFromSquare?.toUpperCase() || 'the key square'}.`
      );
    }
    setHintMenuOpen(false);
  };

  const showAnswer = () => {
    if (isCompleted || isOpponentThinking || isTimedOut) return;
    if (hintStage === 0) setHintsUsed((count) => count + 1);
    setHintStage(2);
    setHintMessage(`The move is ${hintFromSquare?.toUpperCase()} to ${hintToSquare?.toUpperCase()}.`);
    setHintMenuOpen(false);
  };

  /** A move made while analysing: any piece, either side. */
  const applyAnalysisMove = (from: string, to: string): boolean => {
    const nextGame = new Chess(game.fen());
    let move: Move | null = null;
    try {
      move = nextGame.move({ from, to, promotion: 'q' });
    } catch {
      return false;
    }
    if (!move) return false;
    moveHistoryRef.current = [
      ...moveHistoryRef.current,
      { fen: game.fen(), solutionIndex, lastMove: lastMove?.toTint ? null : lastMove },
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
    setEngineAnalysisMessage('');
    positionAnalysisRequestIdRef.current += 1;
    setIsAnalyzingPosition(false);
    return true;
  };

  /** A piece dragged and dropped on the board. */
  const handlePieceDrop = (from: string, to: string): boolean => {
    if (preview || isOpponentThinking) return false;
    if (isAnalysisMode) return applyAnalysisMove(from, to);
    if (isCompleted || isTimedOut) return false;
    return handleMoveAttempt(from, to);
  };

  /** After the time is up: play the answer out on the board, then open it for analysis. */
  const showSolution = () => {
    window.clearTimeout(lineTimerRef.current);
    if (opponentTimerRef.current) window.clearTimeout(opponentTimerRef.current);
    const walker = new Chess(puzzle.fen);
    setIsTimedOut(false);
    setIsTimerRunning(false);
    setGame(new Chess(puzzle.fen));
    setLastMove(null);
    setSolutionIndex(0);
    setSelectedSquare(null);
    setLegalMoves([]);
    moveHistoryRef.current = [];
    setMoveHistoryLength(0);
    redoRef.current = [];
    setRedoLength(0);
    setHintStage(0);
    setHintMessage('');
    setMoveFeedback(null);
    setIsOpponentThinking(true);

    let previousFen = puzzle.fen;
    let index = 0;
    const step = () => {
      const uci = puzzle.requiredSolutionUci[index];
      if (!uci) {
        setIsOpponentThinking(false);
        setIsAnalysisMode(true);
        return;
      }
      const move = walker.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
      moveHistoryRef.current = [...moveHistoryRef.current, { fen: previousFen, solutionIndex: index, lastMove: null }];
      setMoveHistoryLength(moveHistoryRef.current.length);
      previousFen = walker.fen();
      setGame(new Chess(walker.fen()));
      setLastMove({ from: move.from, to: move.to });
      index += 1;
      lineTimerRef.current = window.setTimeout(step, 900);
    };
    lineTimerRef.current = window.setTimeout(step, 500);
  };

  // The arrow keys step back and forward, like the buttons under the board.
  const controlsRef = useRef({ undo: () => {}, redo: () => {} });
  controlsRef.current = { undo: handleUndo, redo: handleRedo };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (/input|textarea|select/i.test((event.target as HTMLElement | null)?.tagName || '')) return;
      if (event.key === 'ArrowLeft') controlsRef.current.undo();
      if (event.key === 'ArrowRight') controlsRef.current.redo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ---------- the board, with its floating messages and a slim panel beside it ----------
  const solving = !isAnalysisMode && !isCompleted && !isTimedOut;
  const whiteToMove = puzzle.toMove !== 'black';
  const timedOutView = isTimedOut && !isAnalysisMode;

  const analysisLead = isAnalysisMode && engineRootFen === game.fen() ? engineCandidates[0] : undefined;
  const whiteShare = analysisLead
    ? Math.abs(analysisLead.evaluation) >= 99000
      ? analysisLead.evaluation > 0
        ? 100
        : 0
      : Math.max(4, Math.min(96, 50 + analysisLead.evaluation / 12))
    : 50;

  const roundButton =
    'flex h-9 items-center justify-center rounded-full px-2.5 text-sm font-bold ring-1 transition';
  const roundTone = whiteToMove
    ? 'bg-slate-50 text-slate-700 ring-slate-200 hover:bg-slate-100 dark:bg-white/10 dark:text-white dark:ring-white/15'
    : 'bg-white/10 text-white ring-white/20 hover:bg-white/20';
  const menuPanel =
    'absolute right-0 top-11 z-30 w-48 rounded-2xl border border-slate-200 bg-white p-2 text-slate-800 shadow-2xl dark:border-white/10 dark:bg-slate-900 dark:text-white';
  const menuItem =
    'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-white/10';

  return (
    <div className="mx-auto w-full max-w-[1600px]">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[auto_380px] lg:items-start lg:justify-center lg:gap-6">
        {/* Left: the board */}
        <div className="flex flex-col items-center">
          <div className="flex w-full items-stretch justify-center gap-3">
            <div className="relative w-full lg:w-[min(1180px,calc(100vh-3rem))]" ref={boardWrapRef}>
              {/* The "who is better" line hangs outside the board, so the board never moves when it appears. */}
              {isAnalysisMode && (
                <div className="absolute inset-y-0 right-full mr-2 hidden w-4 lg:block" aria-hidden="true" title="Who is better">
                  <div className="relative h-full overflow-hidden rounded-md bg-slate-900 ring-1 ring-black/10">
                    <div
                      className="absolute inset-x-0 bottom-0 bg-amber-50 transition-all duration-500"
                      style={{ height: `${whiteShare}%` }}
                    />
                  </div>
                </div>
              )}
              <ChessboardView
                fen={preview ? preview.fen : game.fen()}
                boardOrientation={boardOrientation}
                isInteractive={
                  !preview && !isOpponentThinking && (isAnalysisMode || (!isCompleted && !isTimedOut))
                }
                allowPieceDragging
                onPieceDrop={handlePieceDrop}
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
                className="max-w-none"
              />

              {/* A wrong move: a small card shakes in over the board and goes by itself */}
              {wrongToast && (
                <div key={wrongMoveSignal} className="bt-wrong" role="alert">
                  <span className="bt-wrong-x" aria-hidden="true">✕</span>
                  <span className="bt-wrong-text">
                    <strong>Not that move</strong>
                    <small>Try another one</small>
                  </span>
                </div>
              )}
              {timedOutView && (
                <div className="bt-overlay" role="alertdialog" aria-label="Time is up">
                  <div className="bt-card">
                    <div className="bt-bell" aria-hidden="true">⏰</div>
                    <p className="bt-title">Time's up!</p>
                    <p className="bt-sub">Try this puzzle again, or look at the answer.</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button type="button" onClick={handleReset} className="bt-btn bt-primary">
                        Try again
                      </button>
                      <button type="button" onClick={showSolution} className="bt-btn">
                        See answer
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: who moves, the numbers, then the engine */}
        <div className="space-y-3">
          {topSlot}
          <div
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${
              whiteToMove
                ? 'bg-white ring-1 ring-slate-200 dark:bg-white/10 dark:ring-white/15'
                : 'bg-slate-900 text-white dark:bg-black'
            }`}
          >
            <span
              className={`h-6 w-6 shrink-0 rounded-full ${
                whiteToMove ? 'border-2 border-slate-300 bg-white' : 'border-2 border-white/30 bg-slate-950'
              }`}
            />
            <div className="min-w-0">
              <p className="whitespace-nowrap text-base font-bold">{whiteToMove ? 'White' : 'Black'} to move</p>
              <p className={`text-xs ${whiteToMove ? 'text-slate-500 dark:text-white/60' : 'text-white/60'}`}>
                {solving ? 'Find the best move' : isAnalysisMode ? 'Analysing with the engine' : 'Time is up'}
              </p>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              {solving && (
                <div className="relative" data-hint-menu>
                  <button
                    type="button"
                    onClick={() => setHintMenuOpen((open) => !open)}
                    aria-label="Hint"
                    aria-expanded={hintMenuOpen}
                    title="Hint"
                    className={`${roundButton} w-9 ${roundTone} ${hintStage > 0 ? '!text-amber-500' : ''}`}
                  >
                    <Lightbulb className="h-[18px] w-[18px]" />
                  </button>
                  {hintMenuOpen && (
                    <div className={menuPanel}>
                      <button type="button" onClick={showHint} className={menuItem}>
                        Show a hint
                      </button>
                      <button type="button" onClick={showAnswer} className={menuItem}>
                        Show the answer
                      </button>
                    </div>
                  )}
                </div>
              )}

              {solving && (
                <div className="relative" data-timer-menu>
                  <button
                    type="button"
                    onClick={() => setTimerMenuOpen((open) => !open)}
                    aria-label="Set a timer"
                    aria-expanded={timerMenuOpen}
                    title="Timer"
                    className={`${roundButton} gap-1.5 tabular-nums ${roundTone} ${
                      isTimerRunning && (timeRemainingSeconds ?? 99) <= 10 ? '!text-rose-500' : ''
                    }`}
                  >
                    <Clock3 className="h-[18px] w-[18px]" />
                    {isTimerRunning && formattedTimeRemaining}
                  </button>
                  {timerMenuOpen && (
                    <div className={menuPanel}>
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
                          className={`${menuItem} ${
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

          {solving && hintMessage && (
            <div
              key={hintMessage}
              role="status"
              className="bt-hintcard flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-950 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-100"
            >
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Hint</p>
                <p className="mt-0.5 text-sm font-semibold leading-snug">{hintMessage}</p>
              </div>
            </div>
          )}

          {!isAnalysisMode && (
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white text-center dark:divide-white/10 dark:border-white/10 dark:bg-white/5">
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
          )}

          {(isCompleted || isAnalysisMode) && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onNext}
                className="h-12 flex-1 rounded-2xl bg-indigo-600 px-6 font-bold text-white shadow-lg shadow-indigo-950/20 transition hover:bg-indigo-700"
              >
                Next puzzle
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Try this puzzle again"
                title="Try this puzzle again"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            </div>
          )}

          {isAnalysisMode && (
            <section
              aria-label="Engine analysis"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#1e2025]"
            >
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">Engine</p>
                  <p className="text-lg font-extrabold leading-tight text-slate-900 dark:text-white">
                    {analysisLead ? describeScore(analysisLead.evaluation) : isAnalyzingPosition ? 'Thinking…' : 'Move a piece'}
                  </p>
                </div>
                <span className="rounded-xl bg-slate-900 px-3 py-2 font-mono text-xl font-extrabold tabular-nums text-white dark:bg-white dark:text-slate-900">
                  {analysisLead ? formatScore(analysisLead.evaluation) : '–'}
                </span>
              </div>
              <div className="h-1 bg-slate-900 lg:hidden" aria-hidden="true">
                <div className="h-full bg-amber-50 transition-all duration-500" style={{ width: `${whiteShare}%` }} />
              </div>
              <div className={`h-0.5 bg-emerald-500 ${isAnalyzingPosition ? 'animate-pulse' : 'opacity-0'}`} />

              <div className="px-4 pb-4 pt-1">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                  Best lines <span className="font-medium normal-case tracking-normal">· hover to preview, click to play</span>
                </p>
                {engineRootFen === game.fen() && engineCandidates.length > 0 ? (
                  <ol className="space-y-2">
                    {engineCandidates.map((candidate, lineIndex) => {
                      const root = engineRootFen.split(' ');
                      const blackFirst = root[1] === 'b';
                      const startNumber = Number(root[5]) || 1;
                      return (
                        <li key={`${candidate.moveUci}-${lineIndex}`} className="flex items-center gap-2">
                          <span
                            className="w-12 shrink-0 rounded-lg py-1.5 text-center font-mono text-xs font-extrabold tabular-nums text-white"
                            style={{ backgroundColor: LINE_COLORS[lineIndex] ?? '#0f172a' }}
                          >
                            {formatScore(candidate.evaluation)}
                          </span>
                          <div className="bt-line flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto whitespace-nowrap rounded-lg bg-slate-50 px-2 py-1.5 dark:bg-white/5">
                            {candidate.pvSan.map((san, plyIndex) => {
                              const whiteMove = (plyIndex % 2 === 0) === !blackFirst;
                              const number = startNumber + Math.floor((plyIndex + (blackFirst ? 1 : 0)) / 2);
                              return (
                                <React.Fragment key={plyIndex}>
                                  {(whiteMove || plyIndex === 0) && (
                                    <span className="pl-1 text-xs font-medium text-slate-400">
                                      {number}
                                      {whiteMove ? '.' : '…'}
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => playLine(lineIndex, plyIndex)}
                                    onMouseEnter={() => showPreview(lineIndex, plyIndex)}
                                    onMouseLeave={hidePreview}
                                    onFocus={() => showPreview(lineIndex, plyIndex)}
                                    onBlur={hidePreview}
                                    className={`rounded-md px-1 py-0.5 text-sm font-bold transition hover:bg-emerald-100 hover:text-emerald-900 dark:hover:bg-emerald-400/20 ${
                                      plyIndex === 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-white/80'
                                    }`}
                                  >
                                    {san}
                                  </button>
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <p className="py-3 text-sm text-slate-500 dark:text-white/55">
                    {isAnalyzingPosition
                      ? 'The engine is thinking. The first time can take a few seconds to load.'
                      : engineAnalysisMessage || 'Waiting for the engine…'}
                  </p>
                )}
              </div>

              <p className="border-t border-slate-100 px-4 py-3 text-xs leading-snug text-slate-500 dark:border-white/10 dark:text-white/55">
                Move any piece for either side. Right-click a square to mark it, or drag with the right button to draw an arrow.
              </p>
            </section>
          )}
          {/* Back and forward, bottom right; the arrow keys do the same */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={moveHistoryLength === 0}
              aria-label="Take back a move"
              title="Back (left arrow)"
              className="flex h-9 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-35 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoLength === 0}
              aria-label="Play the move again"
              title="Forward (right arrow)"
              className="flex h-9 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-35 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticePuzzleTrainer;
