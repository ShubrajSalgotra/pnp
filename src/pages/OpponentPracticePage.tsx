import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useBoardTouchTap } from '../hooks/useBoardTouchTap';
import { useBoardMarks } from '../hooks/useBoardMarks';
import { useBoardStyle } from '../components/chess/boardStyle';
import { useNavigate } from 'react-router-dom';
import { Chess, type Square } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { Loader2, RotateCcw, ChevronLeft, ChevronRight, SkipBack, SkipForward, FlipVertical2, ArrowLeftRight, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { BotSetup, type BotSetupProgress } from '../components/opponent/BotSetup';
import { PawnsposesPiece } from '../components/chess/PawnsposesPiece';
import { formatEval } from '../utils/gameReviewAnalysis';
import { ChessReport } from '../types/report';
import { fetchOpponentOpeningBook } from '../services/opponentRepertoireService';
import { useChessboardInteraction } from '../hooks/useChessboardInteraction';
import { useChessSounds } from '../hooks/useChessSounds';
import { BoardLastMove } from '../utils/chessboardTheme';
import { loadPracticeOpponent } from '../utils/practiceOpponent';
import {
  type ChessColor,
  positionKeyFromFen,
} from '../utils/opponentOpeningBook';
import {
  BotMoveResult,
  OpponentStyleBot,
  chooseOpponentStyleMove,
  createOpponentStyleBot,
} from '../utils/opponentStyleBot';
import { stockfishService } from '../services/stockfishService';
import { ChessGame } from '../types/game';
import { fetchOpponentLiveProfile } from '../utils/opponentStats';

type PlayerColor = ChessColor;
type GameStatus = 'setup' | 'playing' | 'ended';

const BOT_THINK_DELAY_MS = 450;
const ANALYSIS_DEPTH = 14;
/** Arrow and score colours of the engine lines, best first. */
const LINE_COLORS = ['#15803d', '#2563eb', '#d97706'];

type EngineLine = { uci: string; evaluation: number; sans: string[] };

/** Plain words for a white-centred centipawn score. */
const describeEval = (score: number) => {
  if (Math.abs(score) < 50) return 'Equal position';
  const side = score > 0 ? 'White' : 'Black';
  if (Math.abs(score) > 90000) return `${side} has a forced mate`;
  return Math.abs(score) < 150 ? `${side} is slightly better` : `${side} is winning`;
};

/** How much of the bar belongs to White. */
const whiteShare = (score: number) => Math.max(4, Math.min(96, 50 + score / 12));
/** How long the "ready" animation stays before the game starts. */
const READY_PAUSE_MS = 1200;

const OpponentPracticePage: React.FC = () => {
  const boardStyle = useBoardStyle();
  const navigate = useNavigate();
  const { playFromMove, playIllegal } = useChessSounds();

  const [report, setReport] = useState<ChessReport | null>(null);
  const [bot, setBot] = useState<OpponentStyleBot | null>(null);
  const [playerColor, setPlayerColor] = useState<PlayerColor>('w');
  const [status, setStatus] = useState<GameStatus>('setup');
  
  // Game history tracking for analysis mode
  const [history, setHistory] = useState<Array<{
    fen: string;
    lastMove: BoardLastMove | null;
    san: string | null;
  }>>([{ fen: new Chess().fen(), lastMove: null, san: null }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [botActive, setBotActive] = useState(true);
  const [boardOrientation, setBoardOrientation] = useState<'white' | 'black'>('white');
  const [rightPanelTab, setRightPanelTab] = useState<'stats' | 'tree'>('stats');

  const [isBotThinking, setIsBotThinking] = useState(false);
  const [lastBotSource, setLastBotSource] = useState<string | null>(null);
  const [resultText, setResultText] = useState<string | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [progress, setProgress] = useState<BotSetupProgress | null>(null);

  /** Engine lines for `fen`; only filled while the bot is off. */
  const [analysis, setAnalysis] = useState<{ fen: string; lines: EngineLine[]; failed?: boolean } | null>(null);

  const botJobRef = useRef(0);
  const movesBoxRef = useRef<HTMLDivElement>(null);
  const setupJobRef = useRef(0);

  useEffect(() => {
    const loaded = loadPracticeOpponent();
    if (!loaded) {
      navigate('/analyze', { replace: true });
      return;
    }

    setReport(loaded);

    return () => {
      setupJobRef.current += 1;
      botJobRef.current += 1;
      void stockfishService.clearStrengthLimit().catch(() => undefined);
    };
  }, [navigate]);

  const describeResult = useCallback((game: Chess, humanColor: PlayerColor) => {
    if (game.isCheckmate()) {
      const winner = game.turn() === 'w' ? 'b' : 'w';
      return winner === humanColor ? 'You win — checkmate' : `${report?.username || 'Opponent'} wins — checkmate`;
    }
    if (game.isDraw()) {
      if (game.isStalemate()) return 'Draw — stalemate';
      if (game.isThreefoldRepetition()) return 'Draw — repetition';
      if (game.isInsufficientMaterial()) return 'Draw — insufficient material';
      return 'Draw';
    }
    return 'Game over';
  }, [report?.username]);

  const applyBotMove = useCallback(
    async (humanColor: PlayerColor, currentHistory: typeof history) => {
      const jobId = ++botJobRef.current;
      setIsBotThinking(true);
      try {
        await new Promise((resolve) => window.setTimeout(resolve, BOT_THINK_DELAY_MS));
        if (jobId !== botJobRef.current || !bot) return;

        const currentPosition = currentHistory[currentHistory.length - 1];
        const move: BotMoveResult | null = await chooseOpponentStyleMove(bot, currentPosition.fen);
        if (jobId !== botJobRef.current || !move) return;

        const game = new Chess(currentPosition.fen);
        let played;
        try {
          played = game.move({
            from: move.from,
            to: move.to,
            promotion: move.promotion,
          });
        } catch (err) {
          console.error("Bot tried to play invalid move:", move, err);
          return;
        }

        if (!played) return;

        const nextHist = [
          ...currentHistory,
          {
            fen: game.fen(),
            lastMove: { from: played.from, to: played.to },
            san: played.san,
          },
        ];
        setHistory(nextHist);
        setHistoryIndex(nextHist.length - 1);

        setLastBotSource(
          move.source === 'book' && move.bookSupport
            ? `Book · ${move.bookSupport.count}/${move.bookSupport.total} games`
            : `Engine · ~${move.engineElo ?? bot.targetElo} Elo`
        );
        playFromMove({
          san: played.san,
          captured: Boolean(played.captured),
          isCheck: game.inCheck(),
          isCheckmate: game.isCheckmate(),
        });
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate(12);
        }

        if (game.isGameOver()) {
          setStatus('ended');
          setResultText(describeResult(game, humanColor));
          setShowResultModal(true);
        }
      } finally {
        if (jobId === botJobRef.current) setIsBotThinking(false);
      }
    },
    [bot, describeResult, playFromMove]
  );

  const resetGame = useCallback((color: PlayerColor) => {
    botJobRef.current += 1;
    const fresh = new Chess();
    setPlayerColor(color);
    setBoardOrientation(color === 'w' ? 'white' : 'black');

    const initialHistory = [{ fen: fresh.fen(), lastMove: null, san: null }];
    setHistory(initialHistory);
    setHistoryIndex(0);

    setLastBotSource(null);
    setResultText(null);
    setShowResultModal(false);
    setBotActive(true);
    setIsBotThinking(false);
    setStatus('playing');
    void stockfishService.newGame().catch(() => undefined);
  }, []);

  const startGame = useCallback(
    (color: PlayerColor) => {
      if (!bot) return;
      resetGame(color);
    },
    [bot, resetGame]
  );

  const prepareGame = useCallback(
    async (color: PlayerColor, maxGames: number) => {
      if (!report || isPreparing) return;

      const jobId = ++setupJobRef.current;
      const opponentColor: PlayerColor = color === 'w' ? 'b' : 'w';
      setIsPreparing(true);
      setSetupError(null);
      setEngineError(null);
      setBot(null);
      setProgress({ stage: 'fetch', games: 0, percent: 3 });

      const engineTask = stockfishService.init().then(
        () => ({ ready: true as const }),
        (error: unknown) => ({ ready: false as const, error })
      );
      const ratingsTask = fetchOpponentLiveProfile(report.platform, report.username)
        .then((profile) => profile.ratings)
        .catch((error: unknown) => {
          console.warn('Could not load live opponent ratings; using saved game ratings.', error);
          return null;
        });

      try {
        const [book, liveRatings, engine] = await Promise.all([
          fetchOpponentOpeningBook(
            report.platform,
            report.username,
            (gamesFetched, completedPages, totalPages) => {
              if (setupJobRef.current !== jobId) return;
              // fetching fills the first 60% of the bar, studying the rest
              const share = Math.max(gamesFetched / maxGames, totalPages ? (completedPages ?? 0) / totalPages : 0);
              setProgress({ stage: 'fetch', games: Math.min(gamesFetched, maxGames), percent: 3 + Math.round(Math.min(1, share) * 57) });
            },
            opponentColor,
            maxGames,
            (studied, total) => {
              if (setupJobRef.current !== jobId) return;
              setProgress({ stage: 'study', games: studied, percent: 60 + Math.round((studied / total) * 40) });
            }
          ),
          ratingsTask,
          engineTask,
        ]);
        if (setupJobRef.current !== jobId) return;

        if (!engine.ready) {
          console.error('Stockfish failed to start:', engine.error);
          setEngineError('Stockfish could not start. Historical moves still work; other positions may use a fallback move.');
        }

        const games = Array.isArray(report.rawGameData)
          ? (report.rawGameData as ChessGame[])
          : [];
        setBot(
          createOpponentStyleBot(games, report.username, {
            report,
            book,
            liveRatings,
          })
        );
        setProgress({ stage: 'ready', games: book.gamesScanned ?? book.gamesUsed, percent: 100 });
        await new Promise((resolve) => window.setTimeout(resolve, READY_PAUSE_MS));
        if (setupJobRef.current !== jobId) return;
        resetGame(color);
        setProgress(null);
      } catch (error) {
        console.error('Could not prepare full opponent repertoire:', error);
        if (setupJobRef.current === jobId) {
          setProgress(null);
          setSetupError(
            error instanceof Error
              ? `Could not fetch the games: ${error.message}`
              : 'Could not fetch the games. Please try again later.'
          );
        }
      } finally {
        if (setupJobRef.current === jobId) setIsPreparing(false);
      }
    },
    [isPreparing, report, resetGame]
  );

  const handlePlayerMove = useCallback(
    (from: string, to: string): boolean => {
      if (status === 'setup' || isBotThinking || (botActive && status !== 'playing')) return false;

      const currentPosition = history[historyIndex];
      const tempGame = new Chess(currentPosition.fen);
      
      // If bot is active, check if it's the player's turn. 
      // If bot is not active, let the player move any piece (for either side)!
      if (botActive && tempGame.turn() !== playerColor) return false;

      const piece = tempGame.get(from as Square);
      const isPromotion =
        piece?.type === 'p' &&
        ((piece.color === 'w' && to[1] === '8') || (piece.color === 'b' && to[1] === '1'));

      let played;
      try {
        played = tempGame.move({
          from,
          to,
          promotion: isPromotion ? 'q' : undefined,
        });
      } catch (err) {
        playIllegal();
        return false;
      }

      if (!played) {
        playIllegal();
        return false;
      }

      // Truncate history at historyIndex and append the new move
      const truncatedHistory = history.slice(0, historyIndex + 1);
      const nextHistory = [
        ...truncatedHistory,
        {
          fen: tempGame.fen(),
          lastMove: { from: played.from, to: played.to },
          san: played.san,
        },
      ];

      setHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);

      playFromMove({
        san: played.san,
        captured: Boolean(played.captured),
        isCheck: tempGame.inCheck(),
        isCheckmate: tempGame.isCheckmate(),
      });

      if (botActive && tempGame.isGameOver()) {
        setStatus('ended');
        setResultText(describeResult(tempGame, playerColor));
        setShowResultModal(true);
        return true;
      }

      if (botActive) {
        void applyBotMove(playerColor, nextHistory);
      }
      return true;
    },
    [
      status,
      isBotThinking,
      history,
      historyIndex,
      botActive,
      playerColor,
      playIllegal,
      playFromMove,
      applyBotMove,
      describeResult,
    ]
  );

  const currentPosition = history[historyIndex];
  const currentFen = currentPosition ? currentPosition.fen : new Chess().fen();
  const currentLastMove = currentPosition ? currentPosition.lastMove : null;

  const tempGame = useMemo(() => new Chess(currentFen), [currentFen]);
  const isPlayerTurn = tempGame.turn() === playerColor;
  const opponentColor: PlayerColor = playerColor === 'w' ? 'b' : 'w';
  const opponentBookFen = useMemo(() => {
    if (tempGame.turn() === opponentColor) return currentFen;

    if (historyIndex > 0) {
      const previousPosition = history[historyIndex - 1];
      if (previousPosition && new Chess(previousPosition.fen).turn() === opponentColor) {
        return previousPosition.fen;
      }
    }

    return null;
  }, [currentFen, history, historyIndex, opponentColor, tempGame]);
  const opponentBookMoves = useMemo(() => {
    if (!bot || !opponentBookFen) return [];
    return bot.book.positions.get(positionKeyFromFen(opponentBookFen)) || [];
  }, [bot, opponentBookFen]);
  const opponentBookTotal = opponentBookMoves.reduce((sum, move) => sum + move.count, 0);

  const analysing = status !== 'setup' && !botActive;
  const boardEnabled = analysing || (status === 'playing' && !isBotThinking && isPlayerTurn);

  const { boardOptions } = useChessboardInteraction({
    fen: currentFen,
    enabled: boardEnabled,
    lastMove: currentLastMove,
    onMove: handlePlayerMove,
  });
  const boardTouch = useBoardTouchTap(boardOrientation, currentFen, (square, piece) =>
    boardOptions.onSquareClick({ square, piece: piece as never }),
    boardStyle.frameInset
  );

  const boardMarks = useBoardMarks(boardOrientation, currentFen, boardStyle.frameInset);

  const movePairs = useMemo(() => {
    const pairs: Array<{
      number: number;
      white?: { san: string; index: number };
      black?: { san: string; index: number };
    }> = [];
    
    // history[0] is start position, moves start at index 1
    for (let i = 1; i < history.length; i += 2) {
      pairs.push({
        number: Math.floor((i - 1) / 2) + 1,
        white: { san: history[i].san || '', index: i },
        black: history[i + 1] ? { san: history[i + 1].san || '', index: i + 1 } : undefined,
      });
    }
    return pairs;
  }, [history]);

  // Trigger bot move automatically if it's the bot's turn, bot active is enabled, and we are at the latest move
  useEffect(() => {
    if (status === 'playing' && botActive && !isBotThinking && historyIndex === history.length - 1) {
      const currentPosition = history[historyIndex];
      if (currentPosition) {
        const game = new Chess(currentPosition.fen);
        if (game.turn() !== playerColor && !game.isGameOver()) {
          void applyBotMove(playerColor, history);
        }
      }
    }
  }, [botActive, history, historyIndex, playerColor, status, isBotThinking, applyBotMove]);

  const stopBot = useCallback(() => {
    botJobRef.current += 1;
    setIsBotThinking(false);
    setBotActive(false);
  }, []);

  /** Taking a move back means the player wants to study, so the bot steps aside. */
  const goToMove = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(history.length - 1, index));
      if (clamped < historyIndex) stopBot();
      setHistoryIndex(clamped);
    },
    [history.length, historyIndex, stopBot]
  );

  const stepBack = () => goToMove(historyIndex - 1);
  const stepForward = () => goToMove(historyIndex + 1);

  /** Switching the bot back on continues the game from the position on the board. */
  const toggleBot = () => {
    if (botActive) {
      stopBot();
      return;
    }
    const nextHistory = history.slice(0, historyIndex + 1);
    const game = new Chess(currentFen);
    setHistory(nextHistory);
    setLastBotSource(null);
    setStatus(game.isGameOver() ? 'ended' : 'playing');
    setResultText(game.isGameOver() ? describeResult(game, playerColor) : null);
    setBotActive(true);
  };

  useEffect(() => {
    if (status === 'setup') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.closest('input, textarea, select, [contenteditable="true"]')) return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToMove(historyIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToMove(historyIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToMove, historyIndex, status]);

  useEffect(() => {
    if (!analysing) return;
    let cancelled = false;
    // A short wait so flicking through moves does not queue a search for each one.
    const timer = window.setTimeout(async () => {
      try {
        const candidates = await stockfishService.getCandidateMoves(currentFen, ANALYSIS_DEPTH, LINE_COLORS.length);
        if (cancelled) return;
        const lines = candidates.map((candidate) => {
          const walker = new Chess(currentFen);
          const sans: string[] = [];
          try {
            for (const uci of candidate.pvUci.slice(0, 6)) {
              sans.push(walker.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san);
            }
          } catch {
            // keep the moves that did fit the position
          }
          return { uci: candidate.moveUci, evaluation: candidate.evaluation, sans };
        });
        setAnalysis({ fen: currentFen, lines: lines.filter((line) => line.sans.length > 0) });
      } catch (error) {
        console.error('Analysis failed:', error);
        if (!cancelled) setAnalysis({ fen: currentFen, lines: [], failed: true });
      }
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [analysing, currentFen]);

  const engineLines = analysing && analysis?.fen === currentFen ? analysis.lines : [];
  const engineArrows = engineLines
    .map((line, index) => ({
      startSquare: line.uci.slice(0, 2),
      endSquare: line.uci.slice(2, 4),
      color: LINE_COLORS[index],
    }))
    // weakest first, so the best arrow is drawn on top
    .reverse();

  useEffect(() => {
    const box = movesBoxRef.current;
    if (box) box.scrollTop = rightPanelTab === 'tree' ? box.scrollHeight : 0;
  }, [history.length, rightPanelTab]);

  const playEngineMove = (uci: string) => handlePlayerMove(uci.slice(0, 2), uci.slice(2, 4));

  const getGameOutcome = useCallback((outcomeText: string | null) => {
    if (!outcomeText) return { type: 'draw', title: 'Game Over', subtitle: '' };
    
    const text = outcomeText.toLowerCase();
    if (text.includes('you win')) {
      return {
        type: 'win',
        title: 'Victory!',
        subtitle: outcomeText,
      };
    } else if (text.includes('opponent wins') || text.includes('wins')) {
      return {
        type: 'loss',
        title: 'Defeat',
        subtitle: outcomeText,
      };
    } else {
      return {
        type: 'draw',
        title: 'Draw',
        subtitle: outcomeText,
      };
    }
  }, []);

  const cancelSetup = () => {
    setupJobRef.current += 1;
    setIsPreparing(false);
    setProgress(null);
    setBot(null);
  };

  if (!report) {
    return (
      <div className="section-shell flex min-h-[50vh] flex-col items-center justify-center gap-3 py-16">
        <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
        <p className="max-w-md text-center text-sm text-slate-600 dark:text-slate-400">
          Loading opponent dossier…
        </p>
      </div>
    );
  }

  return (
    <div
      className={status === 'setup' ? undefined : 'mx-auto w-full max-w-[1600px] lg:-mb-7 lg:-mt-3'}
    >
      {status === 'setup' ? (
        <BotSetup
          username={report.username}
          progress={progress}
          error={setupError}
          onStart={(color, maxGames) => void prepareGame(color, maxGames)}
          onCancel={cancelSetup}
          onClose={() => navigate('/analyze')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:h-[calc(100dvh-1.5rem)] lg:grid-cols-[auto_380px] lg:grid-rows-[minmax(0,1fr)] lg:justify-center lg:gap-6">
          <div className="relative aspect-square w-full self-center lg:w-[min(calc(100dvh-1.5rem),calc(100vw-42rem))]">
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
                  arrows: engineArrows,
                }}
              />
            </div>
          </div>

          <aside className="flex min-h-0 flex-col gap-3">
            <div className="shrink-0 rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-400/15">
                  <PawnsposesPiece piece={opponentColor === 'w' ? 'wn' : 'bn'} fit className="h-10 w-10" />
                </span>
                <div className="min-w-0">
                  <h1 className="truncate font-display text-lg font-bold leading-tight text-slate-900 dark:text-white">{report.username}</h1>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {bot ? `~${bot.targetElo} Elo · ${bot.book.gamesUsed} games` : ''}
                    {botActive && lastBotSource ? ` · ${lastBotSource}` : ''}
                  </p>
                </div>
                <div className="ml-auto flex shrink-0 gap-1">
                  {[
                    { label: 'New game', icon: RotateCcw, act: () => startGame(playerColor) },
                    {
                      label: 'Change color',
                      icon: ArrowLeftRight,
                      act: () => {
                        botJobRef.current += 1;
                        setStatus('setup');
                        setBot(null);
                        setIsBotThinking(false);
                        setSetupError(null);
                      },
                    },
                    { label: 'Back to opponents', icon: X, act: () => navigate('/analyze') },
                  ].map(({ label, icon: Icon, act }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={act}
                      aria-label={label}
                      title={label}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
                <p className="min-w-0 flex-1 truncate text-sm font-bold text-slate-900 dark:text-white" role="status">
                  {!botActive
                    ? `Analysis · ${tempGame.turn() === 'w' ? 'White' : 'Black'} to move`
                    : status === 'ended'
                      ? resultText
                      : isBotThinking
                        ? 'Thinking…'
                        : 'Your move'}
                </p>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bot {botActive ? 'on' : 'off'}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={botActive}
                  aria-label="Bot replies"
                  title={botActive ? 'Turn the bot off to analyse' : 'Turn the bot on to play from here'}
                  onClick={toggleBot}
                  className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                    botActive ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      botActive ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {engineError && <p className="text-sm text-amber-800 dark:text-amber-200">{engineError}</p>}

            {analysing && (
              <section aria-label="Engine analysis" className="shrink-0 overflow-hidden rounded-2xl bg-slate-900 text-white">
                <div className="flex h-16 items-center justify-between gap-3 px-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Engine</p>
                    <p className="truncate text-sm font-bold">
                      {engineLines.length > 0
                        ? describeEval(engineLines[0].evaluation)
                        : analysis?.fen !== currentFen
                          ? 'Thinking…'
                          : analysis.failed
                            ? 'Could not analyse this position'
                            : 'No moves in this position'}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-2xl font-extrabold tabular-nums">
                    {engineLines.length > 0 ? formatEval(engineLines[0].evaluation) : '–'}
                  </span>
                </div>
                <div className="h-1.5 bg-slate-600" aria-hidden="true">
                  <div
                    className="h-full bg-white transition-all duration-500"
                    style={{ width: `${whiteShare(analysis?.lines[0]?.evaluation ?? 0)}%` }}
                  />
                </div>
                <ol className="space-y-1 p-2">
                  {LINE_COLORS.map((color, index) => {
                    const line = engineLines[index];
                    return (
                      <li key={color} className="h-10">
                        {line ? (
                          <button
                            type="button"
                            onClick={() => playEngineMove(line.uci)}
                            title={line.sans.join(' ')}
                            className="flex h-full w-full cursor-pointer items-center gap-3 rounded-lg px-2 text-left transition hover:bg-white/10"
                          >
                            <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                            <span className="w-14 shrink-0 text-base font-extrabold">{line.sans[0]}</span>
                            <span className="min-w-0 flex-1 truncate text-sm text-white/55">{line.sans.slice(1).join(' ')}</span>
                            <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-white/80">{formatEval(line.evaluation)}</span>
                          </button>
                        ) : (
                          <div className="flex h-full items-center gap-3 px-2" aria-hidden="true">
                            <span className="h-3 w-3 shrink-0 rounded-full bg-white/15" />
                            <span className={`h-3 flex-1 rounded bg-white/10 ${analysis?.fen !== currentFen ? 'animate-pulse' : ''}`} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
              <div className="mb-3 grid shrink-0 grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="tablist">
                {([
                  { id: 'stats', label: 'Their moves' },
                  { id: 'tree', label: 'This game' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={rightPanelTab === tab.id}
                    onClick={() => setRightPanelTab(tab.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-semibold ${
                      rightPanelTab === tab.id
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div ref={movesBoxRef} className="max-h-56 min-h-0 flex-1 overflow-y-auto lg:max-h-none">
                {rightPanelTab === 'stats' ? (
                  opponentBookMoves.length > 0 ? (
                    <div className="space-y-2">
                      {opponentBookMoves.map((move) => {
                        const percentage = Math.round((move.count / opponentBookTotal) * 100);
                        return (
                          <div key={move.san}>
                            <div className="flex items-center justify-between gap-2 text-sm">
                              <span className="font-bold text-slate-900 dark:text-white">{move.san}</span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                {move.count} game{move.count === 1 ? '' : 's'} · {percentage}%
                              </span>
                            </div>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {opponentBookFen ? 'They have not had this position.' : 'Make a move to see their replies.'}
                    </p>
                  )
                ) : movePairs.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">No moves yet.</p>
                ) : (
                  <div className="space-y-1 text-sm">
                    {movePairs.map((pair) => (
                      <div key={pair.number} className="grid grid-cols-[2rem_1fr_1fr] items-center gap-2 text-slate-700 dark:text-slate-300">
                        <span className="text-slate-400">{pair.number}.</span>
                        {[pair.white, pair.black].map((ply, side) =>
                          ply ? (
                            <button
                              key={side}
                              type="button"
                              onClick={() => goToMove(ply.index)}
                              className={`cursor-pointer rounded px-1.5 py-0.5 text-left font-medium ${
                                historyIndex === ply.index
                                  ? 'bg-primary-100 text-primary-900 dark:bg-primary-950/70 dark:text-primary-200'
                                  : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {ply.san}
                            </button>
                          ) : (
                            <span key={side} />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-5 gap-2">
              {[
                { label: 'Start', icon: SkipBack, off: historyIndex === 0, act: () => goToMove(0) },
                { label: 'Back (left arrow)', icon: ChevronLeft, off: historyIndex === 0, act: stepBack },
                {
                  label: 'Flip board',
                  icon: FlipVertical2,
                  off: false,
                  act: () => setBoardOrientation((prev) => (prev === 'white' ? 'black' : 'white')),
                },
                { label: 'Forward (right arrow)', icon: ChevronRight, off: historyIndex === history.length - 1, act: stepForward },
                { label: 'End', icon: SkipForward, off: historyIndex === history.length - 1, act: () => goToMove(history.length - 1) },
              ].map(({ label, icon: Icon, off, act }) => (
                <button
                  key={label}
                  type="button"
                  onClick={act}
                  disabled={off}
                  aria-label={label}
                  title={label}
                  className="flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* End of game outcome modal */}
      {showResultModal && resultText && (() => {
        const outcome = getGameOutcome(resultText);
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm practice-overlay-animate p-4">
            <div className="relative w-full max-w-sm transform overflow-hidden rounded-2xl bg-white p-6 text-center shadow-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 transition-all duration-350 practice-content-animate">
              
              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowResultModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Icon Container */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full mb-4">
                {outcome.type === 'win' ? (
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-500 animate-bounce-subtle">
                    {/* Gold Trophy */}
                    <svg className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 5h-2V3H7v2H5C3.9 5 3 5.9 3 7v1c0 2.55 1.92 4.63 4.39 4.94A5.998 5.998 0 0011 17.9v4h-4v2h10v-2h-4v-4c2.2-.42 3.96-2.02 4.61-4.06C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
                    </svg>
                  </div>
                ) : outcome.type === 'loss' ? (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500">
                    {/* Defeat Icon */}
                    <svg className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    {/* Handshake for Draw */}
                    <svg className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                )}
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {outcome.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {outcome.subtitle}
              </p>

              <div className="mt-6 flex flex-col gap-2">
                <Button
                  type="button"
                  onClick={() => {
                    startGame(playerColor);
                    setShowResultModal(false);
                  }}
                  className="w-full justify-center py-2.5 font-semibold shadow-sm hover:shadow transition"
                >
                  Rematch
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    botJobRef.current += 1;
                    setStatus('setup');
                    setBot(null);
                    setIsBotThinking(false);
                    setShowResultModal(false);
                    setSetupError(null);
                  }}
                  className="w-full justify-center py-2.5"
                >
                  Change Color
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowResultModal(false);
                    stopBot();
                  }}
                  className="w-full justify-center py-2.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white"
                >
                  Analyse the game
                </Button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default OpponentPracticePage;
