import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Move, type Square } from 'chess.js';
import type { Arrow } from 'react-chessboard';
import { auth } from '../services/firebase';
import { getPracticeStats, recordPracticeResult } from '../services/practiceService';
import { stockfishService } from '../services/stockfishService';
import type { PracticePuzzle } from '../types/practice';
import { ChessboardView, type ChessArrow } from './chess/ChessboardView';
import { useChessSounds } from '../hooks/useChessSounds';
import {
  ArrowLeft,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Coins,
  CircleX,
  Lightbulb,
  Lock,
  Palette,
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
};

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
  const [selectedTimerSeconds, setSelectedTimerSeconds] = useState<60 | 180 | null>(null);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [engineCandidates, setEngineCandidates] = useState<EngineCandidate[]>([]);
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

  const [selectedTheme, setSelectedTheme] = useState<BoardThemeId>(() => {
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

  const [isThemePickerOpen, setIsThemePickerOpen] = useState(false);

  // Milestone progression for board unlocks (400, 600, 800)
  const { nextMilestone, nextThemeName, progressPercent } = useMemo(() => {
    if (totalCoins < 400) {
      const pct = Math.min(100, Math.max(5, Math.round((totalCoins / 400) * 100)));
      return {
        nextMilestone: 400,
        nextThemeName: 'Emerald Forest',
        progressPercent: pct,
      };
    } else if (totalCoins < 600) {
      const pct = Math.min(100, Math.max(5, Math.round(((totalCoins - 400) / 200) * 100)));
      return {
        nextMilestone: 600,
        nextThemeName: 'Master Walnut',
        progressPercent: pct,
      };
    } else if (totalCoins < 800) {
      const pct = Math.min(100, Math.max(5, Math.round(((totalCoins - 600) / 200) * 100)));
      return {
        nextMilestone: 800,
        nextThemeName: 'Obsidian Gold',
        progressPercent: pct,
      };
    } else {
      return {
        nextMilestone: 800,
        nextThemeName: 'All Themes Unlocked',
        progressPercent: 100,
      };
    }
  }, [totalCoins]);

  const currentThemeObj = useMemo(() => {
    return AVAILABLE_BOARD_THEMES.find((t) => t.id === selectedTheme) || AVAILABLE_BOARD_THEMES[0];
  }, [selectedTheme]);

  const handleEquipTheme = (themeId: BoardThemeId) => {
    const target = AVAILABLE_BOARD_THEMES.find((t) => t.id === themeId);
    if (!target) return;
    if (totalCoins < target.requiredCoins) {
      return;
    }
    setSelectedTheme(themeId);
    try {
      localStorage.setItem('pnp_board_theme', themeId);
    } catch {
      // ignore
    }
  };

  const opponentTimerRef = useRef<number | null>(null);
  const resultSavedRef = useRef(false);
  const completedRewardedRef = useRef(false);
  const engineRequestIdRef = useRef(0);
  const positionAnalysisRequestIdRef = useRef(0);
  const moveHistoryRef = useRef<PuzzleMoveSnapshot[]>([]);
  const [moveHistoryLength, setMoveHistoryLength] = useState(0);

  // Load user streak and points from Firestore
  useEffect(() => {
    async function loadStats() {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const stats = await getPracticeStats(user.uid);
        if (typeof stats.points === 'number' && stats.points > 0) {
          setTotalCoins(stats.points);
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
    setTimeRemainingSeconds(selectedTimerSeconds);
    setIsTimerRunning(false);
    setEngineCandidates([]);
    setIsAnalyzingPosition(false);
    setEngineAnalysisMessage('');
    setPointsEarned(null);
  }, [puzzle, selectedTimerSeconds]);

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
        return { ...candidate, san };
      });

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

  const handleUndo = () => {
    const previousPosition = moveHistoryRef.current.pop();
    if (!previousPosition) return;
    const wasAnalysisMode = isAnalysisMode;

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
    setIsTimerRunning(false);
    setTimeRemainingSeconds(selectedTimerSeconds);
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
    return arrows;
  }, [hintFromSquare, hintStage, hintToSquare]);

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
  const timerSelectionLocked =
    isTimerRunning || solutionIndex > 0 || wrongAttempts > 0 || isCompleted || isTimedOut;
  const formattedTimeRemaining =
    timeRemainingSeconds === null
      ? null
      : `${Math.floor(timeRemainingSeconds / 60)}:${String(timeRemainingSeconds % 60).padStart(2, '0')}`;

  return (
    <div className="mx-auto w-full max-w-5xl py-2 sm:py-4">
      {/* Back button link */}
      <div className="mb-4 flex items-center">
        <button
          type="button"
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 transition shadow-xs cursor-pointer"
          title="Back to menu"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Main Grid: Prominent Board on Left, Minimalist Card on Right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: The Chessboard */}
        <div className="lg:col-span-8 xl:col-span-8">
          <div className="relative">
            <ChessboardView
              fen={game.fen()}
              boardOrientation={boardOrientation}
              isInteractive={
                !isOpponentThinking && (isAnalysisMode || (!isCompleted && !isTimedOut))
              }
              allowPieceDragging={false}
              onPieceClick={handleSquareClick}
              onSquareClick={handleSquareClick}
              onArrowsChange={handleArrowsChange}
              allowDrawingArrows={true}
              clearArrowsOnClick={true}
              arrowResetKey={arrowResetKey}
              lastMove={lastMove}
              selectedSquare={selectedSquare}
              legalTargets={legalTargets}
              customArrows={customArrows}
              customSquareStyles={{ ...hintSquareStyles, ...wrongMoveSquareStyles }}
              showNotation={true}
              showExternalCoordinates={false}
              theme={selectedTheme}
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
        <div className="lg:col-span-4 xl:col-span-4 space-y-4 pt-1">
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-[#1e2025] dark:text-white/65">
            Click a piece, then click its destination to move. Right-click and drag to draw an analysis arrow; a normal click clears arrows.
            {selectedTimerSeconds !== null && !isTimerRunning && !isTimedOut && (
              <span className="ml-1">The timer starts with your first move.</span>
            )}
            {drawnLineArrows.length > 0 && (
              <span className="ml-1 font-semibold text-slate-800 dark:text-white">
                {drawnLineArrows.length} {drawnLineArrows.length === 1 ? 'move' : 'moves'} drawn
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 dark:border-white/10 dark:bg-[#1e2025]">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-white/70">
              <Clock3 className="h-4 w-4" />
              Timer
            </span>
            {([
              { label: 'Off', seconds: null },
              { label: '1 min', seconds: 60 },
              { label: '3 min', seconds: 180 },
            ] as const).map(({ label, seconds }) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setSelectedTimerSeconds(seconds);
                  setTimeRemainingSeconds(seconds);
                }}
                disabled={timerSelectionLocked}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  selectedTimerSeconds === seconds
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-400/15 dark:text-indigo-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
            {formattedTimeRemaining && (
              <span
                role="timer"
                className={`ml-auto text-sm font-extrabold tabular-nums ${
                  isTimedOut ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-white'
                }`}
              >
                {isTimedOut ? 'Time up' : formattedTimeRemaining}
              </span>
            )}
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
            <div className="space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-400/20 dark:bg-indigo-400/10">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-indigo-950 dark:text-indigo-100">
                    Analysis mode
                  </p>
                  <p className="mt-0.5 text-xs text-indigo-800/80 dark:text-indigo-100/70">
                    Play either side on the board to explore variations.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void runEngineAnalysis(game)}
                  disabled={isAnalyzingPosition}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-indigo-300 bg-white px-3 py-2 text-xs font-bold text-indigo-800 shadow-xs transition hover:bg-indigo-100 disabled:cursor-wait disabled:opacity-60 dark:border-indigo-300/30 dark:bg-white/10 dark:text-indigo-100 dark:hover:bg-white/15"
                >
                  <BarChart3 className="h-4 w-4" />
                  {isAnalyzingPosition ? 'Analyzing…' : 'Analyze position'}
                </button>
              </div>
              {engineCandidates.length > 0 && (
                <ol className="space-y-1.5 border-t border-indigo-200/80 pt-2 dark:border-indigo-300/20">
                  {engineCandidates.map((candidate, index) => {
                    const score = Math.abs(candidate.evaluation) >= 99000
                      ? `M${Math.max(1, Math.round((100000 - Math.abs(candidate.evaluation)) / 100))}`
                      : `${candidate.evaluation > 0 ? '+' : ''}${(candidate.evaluation / 100).toFixed(1)}`;
                    return (
                      <li
                        key={`${candidate.moveUci}-${index}`}
                        className="flex items-center justify-between gap-3 text-xs text-indigo-950 dark:text-indigo-100"
                      >
                        <span className="font-semibold">
                          {index + 1}. {candidate.san}
                        </span>
                        <span className="font-mono tabular-nums">
                          {score} <span className="text-[10px] opacity-70">d{candidate.depth}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
              {engineAnalysisMessage && (
                <p role="status" className="text-xs text-indigo-800 dark:text-indigo-100/80">
                  {engineAnalysisMessage}
                </p>
              )}
            </div>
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

          {/* Coin Card with Milestones towards Board Unlocks */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 text-slate-900 shadow-sm space-y-3 dark:border-white/10 dark:bg-[#1e2025] dark:text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-white/90">
                <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-extrabold">
                  <Coins className="h-4 w-4 text-amber-500" />
                  <span>Coins</span>
                </span>
                {isCompleted && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-xs animate-in zoom-in-75 duration-300">
                    +{pointsEarned ?? 10} 🪙
                  </span>
                )}
              </div>

              {/* Total Coin Badge */}
              <div className="flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-300/80 dark:bg-black/50 dark:border-white/15 px-2.5 py-0.5 text-xs font-extrabold text-amber-800 dark:text-amber-300 shadow-xs">
                <span>🪙</span>
                <span className="tabular-nums font-mono">{totalCoins}</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-white/5">
              <span className="font-semibold text-slate-600 dark:text-white/65">Puzzle rating</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">
                {puzzle.estRating}
              </span>
            </div>

            {/* Glowing Emerald-Gold Progress Bar toward Next Board Unlock */}
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#12281a] p-0.5 border border-slate-200/60 dark:border-transparent">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 shadow-[0_0_12px_rgba(16,185,129,0.7)] transition-all duration-700 ease-out"
                style={{
                  width: `${progressPercent}%`,
                }}
              />
            </div>

            {/* Bottom Range: Current coins & Next milestone */}
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-white/60 pt-0.5">
              <span className="transition-all duration-300 text-slate-900 dark:text-white font-bold">
                {totalCoins} 🪙
              </span>
              <span className="text-right">
                {totalCoins < 800 ? (
                  <>
                    Next unlock: <strong className="text-emerald-600 dark:text-emerald-400">{nextMilestone} 🪙</strong> ({nextThemeName})
                  </>
                ) : (
                  <span className="text-amber-600 dark:text-amber-300 font-bold">All Boards Unlocked! 🏆</span>
                )}
              </span>
            </div>
          </div>

          {/* Board Themes Unlock & Equip Selector */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 text-slate-900 shadow-sm dark:border-white/10 dark:bg-[#1e2025] dark:text-white space-y-3">
            <button
              type="button"
              onClick={() => setIsThemePickerOpen((prev) => !prev)}
              className="flex w-full items-center justify-between cursor-pointer text-left outline-none group"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-white/10 dark:text-emerald-400">
                  <Palette className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-white/90">
                      Board Themes
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.2 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-white/70">
                      {AVAILABLE_BOARD_THEMES.filter((t) => totalCoins >= t.requiredCoins).length}/{AVAILABLE_BOARD_THEMES.length}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-white/60">
                    Active: <strong className="text-primary-700 dark:text-emerald-400 font-semibold">{currentThemeObj.name}</strong>
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 dark:text-white/50 transition-transform duration-200 ${
                  isThemePickerOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* List of Board Themes with 400, 600, 800 Unlock Milestones */}
            {isThemePickerOpen && (
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/10 animate-in fade-in duration-200">
                {AVAILABLE_BOARD_THEMES.map((item) => {
                  const isUnlocked = totalCoins >= item.requiredCoins;
                  const isActive = selectedTheme === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                        isActive
                          ? 'border-emerald-500/50 bg-emerald-50/60 dark:bg-emerald-950/20 dark:border-emerald-500/40'
                          : isUnlocked
                          ? 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-100/80 dark:border-white/5 dark:bg-white/5 dark:hover:bg-white/10'
                          : 'border-dashed border-slate-200 bg-slate-50/30 dark:border-white/5 dark:bg-white/[0.02] opacity-75'
                      }`}
                    >
                      {/* Theme Preview & Name */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* 2x2 board color preview swatch */}
                        <div className="grid grid-cols-2 h-7 w-7 rounded-lg overflow-hidden shrink-0 border border-black/10 dark:border-white/20 shadow-xs">
                          <div style={{ backgroundColor: item.lightColor }} />
                          <div style={{ backgroundColor: item.darkColor }} />
                          <div style={{ backgroundColor: item.darkColor }} />
                          <div style={{ backgroundColor: item.lightColor }} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-white/60 truncate">
                            {isUnlocked
                              ? item.subtitle
                              : `Unlocks at ${item.requiredCoins} 🪙 (need ${item.requiredCoins - totalCoins} more)`}
                          </p>
                        </div>
                      </div>

                      {/* Action: Active / Equip / Locked */}
                      <div className="shrink-0 ml-2">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 text-white px-2.5 py-1 text-[11px] font-bold shadow-xs">
                            <Check className="h-3 w-3" />
                            Active
                          </span>
                        ) : isUnlocked ? (
                          <button
                            type="button"
                            onClick={() => handleEquipTheme(item.id)}
                            className="inline-flex items-center rounded-lg bg-slate-800 hover:bg-slate-900 text-white dark:bg-white/15 dark:hover:bg-white/25 px-2.5 py-1 text-[11px] font-bold cursor-pointer transition shadow-xs"
                          >
                            Equip
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-black/40 px-2 py-1 text-[10px] font-bold text-slate-500 dark:text-white/40">
                            <Lock className="h-3 w-3" />
                            <span>{item.requiredCoins} 🪙</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticePuzzleTrainer;