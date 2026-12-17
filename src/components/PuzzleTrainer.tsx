import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useBoardTouchTap } from '../hooks/useBoardTouchTap';
import { useBoardMarks } from '../hooks/useBoardMarks';
import { buzz, celebrate } from '../utils/puzzleFx';
import type { PuzzleTrainingCategory as StartCategory } from '../types/puzzle';
import { useBoardStyle } from '../components/chess/boardStyle';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  Clock3,
  ExternalLink,
  Eye,
  Flag,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  ShieldAlert
} from 'lucide-react';
import { GameAnalysis } from '../types/analysis';
import { ChessGame } from '../types/game';
import {
  PuzzleTrainingCategory,
  PuzzleTrainingConfig,
  TrainerPuzzle,
  WeaknessMiningProgress
} from '../types/puzzle';
import { useAuth } from '../contexts/AuthContext';
import { useChessboardInteraction } from '../hooks/useChessboardInteraction';
import { useChessSounds } from '../hooks/useChessSounds';
import { formatEval, isImplausibleFen } from '../utils/gameReviewAnalysis';
import {
  BoardLastMove,
  HINT_SQUARE_TINT,
  WRONG_MOVE_TINT,
  tryPlayMove,
} from '../utils/chessboardTheme';
import { puzzleService } from '../services/puzzleService';
import { stockfishService } from '../services/stockfishService';
import { userDataService } from '../services/userDataService';
import { DEFAULT_PUZZLE_PROGRESS } from '../types/userData';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

/** "42 sec" or "1 min 12 sec". */
const describeThinkTime = (seconds: number) => {
  const total = Math.max(0, Math.round(seconds));
  if (total < 60) return `${total} sec`;
  const minutes = Math.floor(total / 60);
  return total % 60 ? `${minutes} min ${total % 60} sec` : `${minutes} min`;
};

const OPPONENT_REPLY_DELAY_MS = 420;
const EXPLORE_ENGINE_DEPTH = 12;
const EXPLORE_ARROW_COLORS = ['#15781B', '#65a30d', '#a3e635'];

type ExploreCandidate = {
  rank: number;
  san: string;
  from: string;
  to: string;
  moveUci: string;
  evaluation: number;
};

interface PuzzleTrainerProps {
  analysis?: GameAnalysis | null;
  platform?: 'lichess' | 'chess.com';
  username?: string;
  games?: ChessGame[];
  rated?: boolean;
  /** Open this set straight away instead of showing the set picker. */
  initialCategory?: StartCategory;
  /** Shown above the right-hand column, e.g. the Practice source tabs. */
  topSlot?: React.ReactNode;
}

const trainingCategories: Array<{
  id: PuzzleTrainingCategory;
  title: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'fix-weakness',
    title: 'Fix My Weaknesses',
    description: 'Replays critical moments from your last 20 games — long thinks and blunders.',
    icon: <ShieldAlert className="h-5 w-5" />
  },
  {
    id: 'master-opening',
    title: 'Master My Openings',
    description: 'Opening-phase puzzles to improve early plans, development, and punishment patterns.',
    icon: <BookOpen className="h-5 w-5" />
  },
  {
    id: 'master-endgames',
    title: 'Master My Endgames',
    description: 'Endgame puzzles for technique, calculation, and clean conversion.',
    icon: <Flag className="h-5 w-5" />
  }
];

const PuzzleTrainer: React.FC<PuzzleTrainerProps> = ({
  analysis,
  platform,
  username,
  games,
  rated,
  initialCategory,
  topSlot
}) => {
  const boardStyle = useBoardStyle();
  const boardBoxRef = useRef<HTMLDivElement>(null);
  const { currentUser } = useAuth();
  const sounds = useChessSounds();
  const chessRef = useRef(new Chess());
  const sessionRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const bestStreakRef = useRef(0);
  const failedRef = useRef(0);
  const byCategoryRef = useRef<Partial<Record<PuzzleTrainingCategory, number>>>({});
  const wrongFlashTimerRef = useRef<number | null>(null);
  const replyTimerRef = useRef<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PuzzleTrainingCategory | null>(initialCategory ?? null);
  const [trainingConfig, setTrainingConfig] = useState<PuzzleTrainingConfig | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState<TrainerPuzzle | null>(null);
  const [solutionIndex, setSolutionIndex] = useState(0);
  const [fen, setFen] = useState(chessRef.current.fen());
  const [status, setStatus] = useState('Choose a training target to begin.');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [solved, setSolved] = useState(0);
  const [, setBestStreak] = useState(0);
  const [boardOrientation, setBoardOrientation] = useState<'white' | 'black'>('white');
  /** 0 = none, 1 = highlight piece square, 2 = green arrow */
  const [hintLevel, setHintLevel] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isExploring, setIsExploring] = useState(false);
  const [explorePlyCount, setExplorePlyCount] = useState(0);
  const [exploreCandidates, setExploreCandidates] = useState<ExploreCandidate[]>([]);
  const [exploreEngineLoading, setExploreEngineLoading] = useState(false);
  const [isAwaitingReply, setIsAwaitingReply] = useState(false);
  const exploreEngineRequestRef = useRef(0);
  const [miningProgress, setMiningProgress] = useState<WeaknessMiningProgress | null>(null);
  const [lastMove, setLastMove] = useState<BoardLastMove | null>(null);
  const [wrongSquare, setWrongSquare] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadProgress = async () => {
      if (!currentUser?.id) {
        setSolved(0);
        setStreak(0);
        setBestStreak(0);
        bestStreakRef.current = 0;
        failedRef.current = 0;
        byCategoryRef.current = {};
        return;
      }

      const progress = await userDataService.loadPuzzleProgress(currentUser.id);
      if (cancelled) return;

      setSolved(progress.solved);
      setStreak(progress.streak);
      setBestStreak(progress.bestStreak);
      bestStreakRef.current = progress.bestStreak;
      failedRef.current = progress.failed || 0;
      byCategoryRef.current = progress.byCategory || {};
    };

    void loadProgress();
    return () => {
      cancelled = true;
    };
  }, [currentUser?.id]);

  const persistProgress = (
    nextSolved: number,
    nextStreak: number,
    category: PuzzleTrainingCategory | null,
    targetRating: number | null,
    options?: { failed?: boolean; puzzleId?: string; rating?: number | null }
  ) => {
    if (!currentUser?.id) return;

    bestStreakRef.current = Math.max(bestStreakRef.current, nextStreak);
    setBestStreak(bestStreakRef.current);
    if (options?.failed) {
      failedRef.current += 1;
    } else if (category) {
      byCategoryRef.current = {
        ...byCategoryRef.current,
        [category]: (byCategoryRef.current[category] || 0) + 1,
      };
    }

    void userDataService.savePuzzleProgress({
      ...DEFAULT_PUZZLE_PROGRESS(currentUser.id),
      solved: nextSolved,
      failed: failedRef.current,
      streak: nextStreak,
      bestStreak: bestStreakRef.current,
      lastCategory: category,
      targetRating,
      byCategory: byCategoryRef.current,
    });

    if (options?.puzzleId) {
      void userDataService.recordPuzzleAttempt({
        userId: currentUser.id,
        puzzleId: options.puzzleId,
        category,
        rating: options.rating ?? null,
        solved: !options.failed,
        streakAfter: nextStreak,
      });
    }
  };

  const clearReplyTimer = () => {
    if (replyTimerRef.current != null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsAwaitingReply(false);
  };

  const syncLastMoveFromBoard = () => {
    const history = chessRef.current.history({ verbose: true });
    const previous = history[history.length - 1];
    setLastMove(previous ? { from: previous.from, to: previous.to } : null);
  };

  const sideToMove = fen.split(' ')[1] === 'b' ? 'Black' : 'White';
  const isWeaknessMode = selectedCategory === 'fix-weakness';
  const weakness = currentPuzzle?.weakness;

  useEffect(() => {
    if (!selectedCategory) return;

    let cancelled = false;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const startSession = async () => {
      setIsLoading(true);
      setError(null);
      setMiningProgress(null);
      setStatus(
        selectedCategory === 'fix-weakness'
          ? 'Mining weakness positions from your recent games…'
          : 'Loading your puzzle rating…'
      );

      try {
        const config = await puzzleService.createTrainingConfig(selectedCategory, {
          analysis,
          platform,
          username,
          signal: controller.signal
        });

        if (cancelled || controller.signal.aborted) return;

        setTrainingConfig(config);
        setStreak(0);
        await loadPuzzle(config, controller);
      } catch (startError) {
        if (cancelled || controller.signal.aborted) return;
        if (startError instanceof DOMException && startError.name === 'AbortError') return;
        const message =
          startError instanceof Error ? startError.message : 'Could not start puzzle training.';
        setError(message);
        setStatus('Puzzle loading failed.');
        setIsLoading(false);
      }
    };

    void startSession();

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, analysis, platform, username]);

  useEffect(() => {
    if (initialCategory || !selectedCategory || !sessionRef.current) return;

    sessionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [initialCategory, selectedCategory]);

  const loadPuzzle = async (
    config = trainingConfig,
    existingController?: AbortController
  ) => {
    if (!config) return;

    const controller = existingController ?? new AbortController();
    if (!existingController) {
      abortRef.current?.abort();
      abortRef.current = controller;
    }

    clearReplyTimer();
    setIsLoading(true);
    setError(null);
    setHintLevel(0);
    setIsSolved(false);
    setShowCelebration(false);
    setIsExploring(false);
    setExplorePlyCount(0);
    setExploreCandidates([]);
    setExploreEngineLoading(false);
    setMiningProgress(null);
    setStatus(
      config.category === 'fix-weakness'
        ? 'Mining weakness positions from your recent games…'
        : `Loading a ~${config.targetRating} rated puzzle...`
    );

    try {
      const puzzle = await puzzleService.getNextPuzzle(config, {
        analysis,
        platform,
        username,
        games,
        rated,
        signal: controller.signal,
        onWeaknessProgress: progress => {
          if (controller.signal.aborted) return;
          setMiningProgress(progress);
          setStatus(progress.message);
        }
      });

      if (controller.signal.aborted) return;

      preparePuzzle(puzzle);
      setCurrentPuzzle(puzzle);
      setMiningProgress(null);
      setStatus(
        puzzle.weakness
          ? 'Find the move you missed in this game.'
          : 'Find the best move.'
      );
    } catch (loadError) {
      if (controller.signal.aborted) return;
      const message = loadError instanceof Error ? loadError.message : 'Could not load a puzzle.';
      setError(message);
      setStatus('Puzzle loading failed.');
      setMiningProgress(null);
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const preparePuzzle = (puzzle: TrainerPuzzle) => {
    const puzzleGame = new Chess();

    if (puzzle.lichessPgn) {
      puzzleGame.loadPgn(puzzle.lichessPgn);
    } else if (puzzle.fen) {
      if (isImplausibleFen(puzzle.fen)) {
        throw new Error('This puzzle position looks corrupted. Please load the next puzzle.');
      }
      puzzleGame.load(puzzle.fen);
    } else {
      throw new Error('Puzzle is missing a starting position.');
    }

    if (isImplausibleFen(puzzleGame.fen())) {
      throw new Error('This puzzle position looks corrupted. Please load the next puzzle.');
    }

    chessRef.current = puzzleGame;
    setSolutionIndex(0);
    setFen(puzzleGame.fen());
    setLastMove(null);
    setWrongSquare(null);
    setHintLevel(0);
    setShowCelebration(false);
    setBoardOrientation(
      puzzle.weakness?.playerColor || (puzzleGame.turn() === 'w' ? 'white' : 'black')
    );
  };

  const getExpectedMove = () => currentPuzzle?.solution[solutionIndex];

  const getMoveFromUci = (uciMove: string) => {
    const move: { from: string; to: string; promotion?: string } = {
      from: uciMove.slice(0, 2),
      to: uciMove.slice(2, 4),
    };
    if (uciMove[4]) {
      move.promotion = uciMove[4];
    }
    return move;
  };

  const isLegalUciMove = (game: Chess, uciMove: string) => {
    return game.moves({ verbose: true }).some(move => {
      return move.from === uciMove.slice(0, 2) &&
        move.to === uciMove.slice(2, 4) &&
        (!uciMove[4] || move.promotion === uciMove[4]);
    });
  };

  const flashWrongSquare = (square: string) => {
    if (wrongFlashTimerRef.current != null) {
      window.clearTimeout(wrongFlashTimerRef.current);
    }
    setWrongSquare(square);
    wrongFlashTimerRef.current = window.setTimeout(() => {
      setWrongSquare(null);
      wrongFlashTimerRef.current = null;
    }, 420);
  };

  const playUciMove = (uciMove: string) => {
    if (!isLegalUciMove(chessRef.current, uciMove)) {
      throw new Error(`Illegal puzzle move: ${uciMove}`);
    }

    try {
      const move = chessRef.current.move(getMoveFromUci(uciMove));
      if (!move) {
        throw new Error(`Illegal puzzle move: ${uciMove}`);
      }
      return move;
    } catch {
      throw new Error(`Illegal puzzle move: ${uciMove}`);
    }
  };

  const finishPuzzle = useCallback(() => {
    setIsSolved(true);
    setShowCelebration(true);
    setHintLevel(0);
    const nextSolved = solved + 1;
    const nextStreak = streak + 1;
    setSolved(nextSolved);
    setStreak(nextStreak);
    sounds.playSuccess();
    celebrate(boardBoxRef.current, 0);

    const raiseDifficulty =
      !isWeaknessMode && puzzleService.shouldRaiseDifficulty(nextStreak) && trainingConfig;

    if (raiseDifficulty && trainingConfig) {
      const nextConfig = puzzleService.withRaisedTargetRating(trainingConfig);
      setTrainingConfig(nextConfig);
      persistProgress(nextSolved, nextStreak, selectedCategory, nextConfig.targetRating, {
        puzzleId: currentPuzzle?.id,
        rating: currentPuzzle?.rating ?? null,
      });
      setStatus(
        `Solved! ${puzzleService.getStreakLevelUp()} in a row — next puzzles aim near ${nextConfig.targetRating}.`
      );
      return;
    }

    persistProgress(nextSolved, nextStreak, selectedCategory, trainingConfig?.targetRating ?? null, {
      puzzleId: currentPuzzle?.id,
      rating: currentPuzzle?.rating ?? null,
    });
    setStatus(
      weakness
        ? `Solved! In the game you played ${weakness.playedMoveSan}.`
        : 'Solved! Nice calculation.'
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isWeaknessMode,
    selectedCategory,
    solved,
    sounds,
    streak,
    trainingConfig,
    weakness,
  ]);

  const playOpponentReply = useCallback(
    (replyIndex: number, puzzle: TrainerPuzzle) => {
      const replyUci = puzzle.solution[replyIndex];
      if (!replyUci) return;

      try {
        const reply = playUciMove(replyUci);
        sounds.playFromMove({
          san: reply.san,
          captured: reply.captured,
          isCheck: reply.san.includes('+') || reply.san.includes('#'),
          isCheckmate: reply.san.includes('#'),
        });
        setLastMove({ from: reply.from, to: reply.to });
        const afterReply = replyIndex + 1;
        setSolutionIndex(afterReply);
        setFen(chessRef.current.fen());
        setIsAwaitingReply(false);
        replyTimerRef.current = null;

        if (afterReply >= puzzle.solution.length) {
          finishPuzzle();
        } else {
          setStatus('Correct. Continue the line.');
        }
      } catch (moveError) {
        setIsAwaitingReply(false);
        replyTimerRef.current = null;
        setError(
          moveError instanceof Error ? moveError.message : 'The puzzle line could not be played.'
        );
      }
    },
    // playUciMove is stable enough via chessRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [finishPuzzle, sounds]
  );

  const applyExploreMove = useCallback(
    (sourceSquare: string, targetSquare: string): boolean => {
      const beforeFen = chessRef.current.fen();
      const played = tryPlayMove(beforeFen, sourceSquare, targetSquare);
      if (!played) {
        sounds.playIllegal();
        return false;
      }

      const promotion = played.san.match(/=([QRBN])/i)?.[1]?.toLowerCase();
      try {
        const move = chessRef.current.move({
          from: played.from,
          to: played.to,
          ...(promotion ? { promotion } : {}),
        });
        if (!move) {
          sounds.playIllegal();
          return false;
        }
      } catch {
        sounds.playIllegal();
        return false;
      }

      sounds.playFromMove({
        san: played.san,
        captured: played.captured,
        isCheck: played.isCheck,
        isCheckmate: played.isCheckmate,
      });
      setLastMove({ from: played.from, to: played.to });
      setFen(chessRef.current.fen());
      setExplorePlyCount((count) => count + 1);
      setStatus('Exploring — Stockfish top moves update for this position.');
      return true;
    },
    [sounds]
  );

  const applyPuzzleMove = useCallback(
    (sourceSquare: string, targetSquare: string): boolean => {
      if (isExploring && isSolved) {
        return applyExploreMove(sourceSquare, targetSquare);
      }

      const expectedMove = currentPuzzle?.solution[solutionIndex];

      if (!currentPuzzle || !expectedMove || isSolved || isLoading || isAwaitingReply) {
        return false;
      }

      if (!isLegalUciMove(chessRef.current, expectedMove)) {
        setError(
          'This puzzle position did not match the expected solution. Please load the next puzzle.'
        );
        return false;
      }

      const candidateMove = `${sourceSquare}${targetSquare}${expectedMove[4] || ''}`;

      if (candidateMove !== expectedMove) {
        sounds.playIllegal();
        buzz(boardBoxRef.current);
        flashWrongSquare(targetSquare);
        setStreak(0);
        persistProgress(solved, 0, selectedCategory, trainingConfig?.targetRating ?? null, {
          failed: true,
          puzzleId: currentPuzzle?.id,
          rating: currentPuzzle?.rating ?? null,
        });
        setStatus(
          weakness
            ? `Not quite. In the game you played ${weakness.playedMoveSan} — look for a stronger idea.`
            : 'Not quite. Try another idea.'
        );
        return false;
      }

      try {
        const played = playUciMove(expectedMove);
        sounds.playFromMove({
          san: played.san,
          captured: played.captured,
          isCheck: played.san.includes('+') || played.san.includes('#'),
          isCheckmate: played.san.includes('#'),
        });
        setLastMove({ from: played.from, to: played.to });
        setWrongSquare(null);
        setHintLevel(0);
        const afterPlayer = solutionIndex + 1;
        setSolutionIndex(afterPlayer);
        setFen(chessRef.current.fen());

        if (afterPlayer >= currentPuzzle.solution.length) {
          finishPuzzle();
          return true;
        }

        setStatus('Good! Opponent replies…');
        setIsAwaitingReply(true);
        const puzzleSnapshot = currentPuzzle;
        replyTimerRef.current = window.setTimeout(() => {
          playOpponentReply(afterPlayer, puzzleSnapshot);
        }, OPPONENT_REPLY_DELAY_MS);

        return true;
      } catch (moveError) {
        setError(
          moveError instanceof Error ? moveError.message : 'The puzzle line could not be played.'
        );
        return false;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      applyExploreMove,
      currentPuzzle,
      finishPuzzle,
      isAwaitingReply,
      isExploring,
      isLoading,
      isSolved,
      playOpponentReply,
      selectedCategory,
      solutionIndex,
      solved,
      sounds,
      trainingConfig?.targetRating,
      weakness,
    ]
  );

  const expectedMove = getExpectedMove();
  const canUndo =
    Boolean(currentPuzzle) &&
    !isLoading &&
    (isAwaitingReply ||
      (isExploring && explorePlyCount > 0) ||
      (!isSolved && solutionIndex >= 2));

  const undoLastMove = () => {
    if (!currentPuzzle || isLoading) return;

    if (isAwaitingReply) {
      clearReplyTimer();
      chessRef.current.undo();
      setSolutionIndex(Math.max(0, solutionIndex - 1));
      setFen(chessRef.current.fen());
      syncLastMoveFromBoard();
      setWrongSquare(null);
      setStatus(weakness ? 'Find the move you missed in this game.' : 'Find the best move.');
      return;
    }

    if (isExploring && explorePlyCount > 0) {
      chessRef.current.undo();
      setExplorePlyCount((count) => Math.max(0, count - 1));
      setFen(chessRef.current.fen());
      syncLastMoveFromBoard();
      setStatus('Exploring — Stockfish top moves update for this position.');
      return;
    }

    if (isSolved || solutionIndex < 2) return;

    chessRef.current.undo();
    chessRef.current.undo();
    setSolutionIndex(solutionIndex - 2);
    setFen(chessRef.current.fen());
    syncLastMoveFromBoard();
    setWrongSquare(null);
    setHintLevel(0);
    setStatus('Back one move — find the best continuation.');
  };

  const requestHint = () => {
    if (!currentPuzzle || isSolved || isLoading || isAwaitingReply || hintLevel >= 2) return;
    setHintLevel((level) => {
      const next = Math.min(2, level + 1);
      setStatus(
        next === 1 ? 'Hint: the key piece is highlighted.' : 'Hint: follow the green arrow.'
      );
      return next;
    });
  };

  const boardEnabled = Boolean(
    currentPuzzle &&
      !isLoading &&
      !isAwaitingReply &&
      ((!isSolved && !showCelebration) || isExploring)
  );
  const extraSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};

    if (wrongSquare) {
      styles[wrongSquare] = { backgroundColor: WRONG_MOVE_TINT };
    }

    if (hintLevel >= 1 && expectedMove && !isSolved && !isAwaitingReply) {
      const from = expectedMove.slice(0, 2);
      styles[from] = {
        ...styles[from],
        backgroundColor: HINT_SQUARE_TINT,
      };
    }

    return Object.keys(styles).length > 0 ? styles : undefined;
  }, [expectedMove, hintLevel, isAwaitingReply, isSolved, wrongSquare]);

  const { boardOptions } = useChessboardInteraction({
    fen,
    enabled: boardEnabled,
    lastMove,
    extraSquareStyles,
    onMove: applyPuzzleMove,
  });
  const boardTouch = useBoardTouchTap(boardOrientation, fen, (square, piece) =>
    boardOptions.onSquareClick({ square, piece: piece as never }),
    boardStyle.frameInset
  );

  const boardMarks = useBoardMarks(boardOrientation, fen, boardStyle.frameInset);

  const boardArrows = useMemo(() => {
    if (isExploring && exploreCandidates.length > 0) {
      return exploreCandidates.map((candidate, index) => ({
        startSquare: candidate.from,
        endSquare: candidate.to,
        color: EXPLORE_ARROW_COLORS[index] || EXPLORE_ARROW_COLORS[EXPLORE_ARROW_COLORS.length - 1],
      }));
    }

    if (hintLevel < 2 || !expectedMove || isSolved || isAwaitingReply) return [];
    return [
      {
        startSquare: expectedMove.slice(0, 2),
        endSquare: expectedMove.slice(2, 4),
        color: '#15781B',
      },
    ];
  }, [expectedMove, exploreCandidates, hintLevel, isAwaitingReply, isExploring, isSolved]);

  useEffect(() => {
    if (!isExploring || !currentPuzzle || showCelebration) {
      setExploreCandidates([]);
      setExploreEngineLoading(false);
      return undefined;
    }

    let cancelled = false;
    const requestId = ++exploreEngineRequestRef.current;
    const analyzeFen = fen;

    setExploreEngineLoading(true);

    (async () => {
      try {
        const candidates = await stockfishService.getCandidateMoves(
          analyzeFen,
          EXPLORE_ENGINE_DEPTH,
          3
        );
        if (cancelled || requestId !== exploreEngineRequestRef.current) return;

        const mapped: ExploreCandidate[] = [];
        candidates.forEach((candidate, index) => {
          const from = candidate.moveUci.slice(0, 2);
          const to = candidate.moveUci.slice(2, 4);
          const promotion = candidate.moveUci[4];
          try {
            const probe = new Chess(analyzeFen);
            const move = probe.move({
              from,
              to,
              ...(promotion ? { promotion } : {}),
            });
            if (!move) return;
            mapped.push({
              rank: index + 1,
              san: move.san,
              from: move.from,
              to: move.to,
              moveUci: candidate.moveUci,
              evaluation: candidate.evaluation,
            });
          } catch {
            // Skip illegal / mismatched engine lines.
          }
        });

        setExploreCandidates(mapped);
        setExploreEngineLoading(false);
      } catch {
        if (cancelled || requestId !== exploreEngineRequestRef.current) return;
        setExploreCandidates([]);
        setExploreEngineLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [currentPuzzle, fen, isExploring, showCelebration]);

  useEffect(() => {
    return () => {
      if (wrongFlashTimerRef.current != null) {
        window.clearTimeout(wrongFlashTimerRef.current);
      }
      if (replyTimerRef.current != null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedCategory) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        undoLastMove();
        return;
      }

      if ((event.key === 'h' || event.key === 'H') && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        requestHint();
        return;
      }

      if (
        (event.key === 'ArrowRight' || event.key === 'n' || event.key === 'N') &&
        isSolved &&
        trainingConfig &&
        !isLoading
      ) {
        event.preventDefault();
        void loadPuzzle();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    canUndo,
    hintLevel,
    isAwaitingReply,
    isLoading,
    isSolved,
    selectedCategory,
    solutionIndex,
    trainingConfig,
  ]);

  const resetCurrentPuzzle = () => {
    if (!currentPuzzle) return;
    clearReplyTimer();
    setHintLevel(0);
    setIsSolved(false);
    setShowCelebration(false);
    setIsExploring(false);
    setExplorePlyCount(0);
    setExploreCandidates([]);
    setExploreEngineLoading(false);
    setWrongSquare(null);
    setStatus(weakness ? 'Find the move you missed in this game.' : 'Find the best move.');
    preparePuzzle(currentPuzzle);
  };

  const showSolution = () => {
    if (!currentPuzzle) return;
    clearReplyTimer();

    try {
      let nextIndex = solutionIndex;
      let finalMove: { from: string; to: string } | null = null;
      while (nextIndex < currentPuzzle.solution.length) {
        const move = currentPuzzle.solution[nextIndex];
        const played = playUciMove(move);
        finalMove = { from: played.from, to: played.to };
        nextIndex += 1;
      }
      setSolutionIndex(nextIndex);
      setFen(chessRef.current.fen());
      if (finalMove) setLastMove(finalMove);
      setStreak(0);
      persistProgress(solved, 0, selectedCategory, trainingConfig?.targetRating ?? null, {
        failed: true,
        puzzleId: currentPuzzle?.id,
        rating: currentPuzzle?.rating ?? null,
      });
      setIsSolved(true);
      setShowCelebration(false);
      setHintLevel(0);
      setStatus(
        weakness
          ? `Solution shown. You played ${weakness.playedMoveSan} in the game.`
          : 'Solution shown. Try the next puzzle fresh.'
      );
    } catch (solutionError) {
      setError(solutionError instanceof Error ? solutionError.message : 'Could not show the solution.');
    }
  };

  const clearSelection = () => {
    abortRef.current?.abort();
    clearReplyTimer();
    setSelectedCategory(null);
    setTrainingConfig(null);
    setCurrentPuzzle(null);
    setError(null);
    setHintLevel(0);
    setIsSolved(false);
    setShowCelebration(false);
    setIsExploring(false);
    setExplorePlyCount(0);
    setExploreCandidates([]);
    setExploreEngineLoading(false);
    setMiningProgress(null);
    setStatus('Choose a training target to begin.');
  };

  const miningPercent = miningProgress
    ? miningProgress.phase === 'loading-games'
      ? 8
      : miningProgress.candidatesTotal > 0
        ? Math.round((miningProgress.candidatesDone / miningProgress.candidatesTotal) * 100)
        : 15
    : 0;

  if (!selectedCategory) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {trainingCategories.map(category => {
          const config = puzzleService.buildTrainingConfig(category.id, analysis);
          const needsAccount = category.id === 'fix-weakness' && (!platform || !username);
          const isAdaptive = category.id === 'master-opening' || category.id === 'master-endgames';

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className="cursor-pointer rounded-2xl border border-primary-200/70 bg-white/70 p-4 text-left transition hover:border-primary-400 hover:bg-primary-50/70 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-primary-500/50 dark:hover:bg-slate-800/70"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                {category.icon}
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">
                {category.description}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-primary-700 dark:text-primary-300">
                  {config.angle}
                </span>
                <Badge variant="outline" className="h-fit w-fit capitalize border-primary-200 text-primary-700 dark:border-slate-600 dark:text-primary-300">
                  {needsAccount ? 'account needed' : isAdaptive ? 'adapts to you' : config.difficulty}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  const solvedView = isSolved && !isLoading;
  const whiteToMove = sideToMove === 'White';
  const statusTone = error
    ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-400/40 dark:bg-rose-400/10 dark:text-rose-100'
    : wrongSquare || status.startsWith('Not quite')
      ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-400/40 dark:bg-rose-400/10 dark:text-rose-100'
      : solvedView && !isExploring
        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-100'
        : 'border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white';
  const iconButton =
    'flex h-9 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-35 dark:border-white/15 dark:bg-white/10 dark:text-white';
  const wideButton =
    'flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white';

  return (
    <div ref={sessionRef} className="mx-auto w-full max-w-[1600px]">
      {!initialCategory && (
        <Button type="button" variant="outline" size="sm" onClick={clearSelection} className="mb-3 cursor-pointer">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Change training
        </Button>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[auto_380px] lg:items-start lg:justify-center lg:gap-6">
        <div ref={boardBoxRef} className="relative aspect-square w-full lg:w-[min(1180px,calc(100vh-3rem))]">
          <div
            {...boardTouch}
            {...boardMarks.handlers}
            className="review-chessboard h-full w-full overflow-hidden rounded-2xl shadow-elevated"
            style={{ background: boardStyle.frame, padding: `${boardStyle.frameInset * 100}%` }}
          >
            <Chessboard
              options={{
                ...boardOptions,
                ...boardStyle.options,
                squareStyles: { ...boardOptions.squareStyles, ...boardMarks.marks },
                allowDrawingArrows: true,
                boardOrientation,
                arrows: boardArrows,
              }}
            />
          </div>

          {isLoading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-white/70 p-4 dark:bg-slate-950/70">
              <div className="w-full max-w-xs rounded-2xl bg-white p-4 text-center text-sm font-semibold text-slate-700 shadow-soft dark:bg-slate-900 dark:text-slate-200">
                {miningProgress ? (
                  <>
                    <p>Scanning your games… {miningPercent}%</p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-primary-600 transition-all duration-300"
                        style={{ width: `${miningPercent}%` }}
                      />
                    </div>
                  </>
                ) : (
                  'Loading puzzle…'
                )}
              </div>
            </div>
          )}
        </div>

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
            <p className="whitespace-nowrap text-base font-bold">{sideToMove} to move</p>
          </div>

          <div role="status" className={`rounded-2xl border px-4 py-3 text-sm font-semibold leading-snug ${statusTone}`}>
            {error || status}
          </div>

          <div className="grid grid-cols-2 divide-x divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white text-center dark:divide-white/10 dark:border-white/10 dark:bg-white/5">
            <div className="px-2 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/50">Rating</p>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums text-slate-900 dark:text-white">{currentPuzzle?.rating ?? '—'}</p>
            </div>
            <button
              type="button"
              onClick={requestHint}
              disabled={!currentPuzzle || isSolved || isLoading || isAwaitingReply || hintLevel >= 2}
              title="Hint (H)"
              className="flex items-center justify-center gap-2 px-2 py-3 text-base font-bold text-amber-700 transition hover:bg-amber-50 disabled:opacity-40 disabled:hover:bg-transparent dark:text-amber-300 dark:hover:bg-amber-400/10"
            >
              <Lightbulb className="h-5 w-5" />
              {hintLevel === 0 ? 'Hint' : hintLevel === 1 ? 'Show move' : 'Hint used'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {solvedView || error ? (
              <button
                type="button"
                onClick={() => loadPuzzle()}
                disabled={!trainingConfig || isLoading}
                className="h-12 flex-1 rounded-2xl bg-indigo-600 px-6 font-bold text-white shadow-lg shadow-indigo-950/20 transition hover:bg-indigo-700 disabled:opacity-40"
              >
                Next puzzle
              </button>
            ) : (
              <>
                <button type="button" onClick={showSolution} disabled={!currentPuzzle || isLoading || isAwaitingReply} className={wideButton}>
                  <Eye className="h-5 w-5" />
                  Show answer
                </button>
                <button type="button" onClick={() => loadPuzzle()} disabled={!trainingConfig || isLoading} className={wideButton}>
                  Skip
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            )}
            {solvedView && (
              <button
                type="button"
                onClick={resetCurrentPuzzle}
                aria-label="Try this puzzle again"
                title="Try this puzzle again"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            )}
          </div>

          {solvedView && !isExploring && (
            <button
              type="button"
              onClick={() => {
                setShowCelebration(false);
                setIsExploring(true);
                setExplorePlyCount(0);
                setStatus('Move any piece to see the best replies.');
              }}
              className={`${wideButton} w-full`}
            >
              Analyse this position
            </button>
          )}

          {isExploring && (
            <section aria-label="Engine analysis" className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                Best moves
              </p>
              {exploreCandidates.length > 0 ? (
                <ol className="space-y-1.5">
                  {exploreCandidates.map((candidate, index) => (
                    <li key={candidate.moveUci} className="flex items-center justify-between gap-3 text-sm">
                      <span className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: EXPLORE_ARROW_COLORS[index] }} />
                        {candidate.san}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {formatEval(candidate.evaluation)}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-slate-500 dark:text-white/55">
                  {exploreEngineLoading ? 'Thinking…' : 'No engine moves for this position.'}
                </p>
              )}
            </section>
          )}

          {weakness && (
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5">
              <p className="font-bold text-slate-900 dark:text-white">
                vs {weakness.opponent} · Move {weakness.moveNumber}
              </p>
              <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                You played <span className="font-mono font-bold">{weakness.playedMoveSan}</span>
              </p>
              {typeof weakness.timeSpentSeconds === 'number' && (
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
                  <Clock3 className="h-3.5 w-3.5" />
                  Thought for {describeThinkTime(weakness.timeSpentSeconds)}
                </p>
              )}
              {weakness.gameUrl && (
                <a
                  href={weakness.gameUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-primary-700 hover:underline dark:text-primary-300"
                >
                  Open game
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setBoardOrientation(boardOrientation === 'white' ? 'black' : 'white')}
              aria-label="Flip board"
              title="Flip board"
              className={iconButton}
            >
              <RefreshCw className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={undoLastMove}
              disabled={!canUndo}
              aria-label="Take back a move"
              title="Back (left arrow)"
              className={iconButton}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PuzzleTrainer;
