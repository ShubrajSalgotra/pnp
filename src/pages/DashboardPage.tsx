import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookClassBanner } from '../components/booking/BookClassBanner';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import {
  AlertCircle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Coins,
  FileText,
  Flame,
  RefreshCw,
  Percent,
  Trophy,
  Zap,
} from 'lucide-react';
import { getLeaderboard, getPracticeStats, getUserPuzzleRating } from '../services/practiceService';
import type { LeaderboardEntry, PracticeStats } from '../types/practice';
import type { ChessReport } from '../types/report';
import { useBoardPrefs } from '../components/chess/boardStyle';
import { DashArt, type DashArtName } from '../components/dashboard/DashArt';
import { BOARD_THEMES } from '../components/chess/boardThemes';
import { PawnsposesPiece, PIECE_SETS, type PieceCode } from '../components/chess/PawnsposesPiece';
import { profileAnalysisService } from '../services/profileAnalysisService';
import { userDataService } from '../services/userDataService';
import { PlayerAnalysisProfile } from '../types/profileAnalysis';
import { GameReportRequest, ReportGenerationProgress } from '../types/report';
import ReportPopup from '../components/ReportPopup';
import { DefaultAvatar } from '../components/DefaultAvatar';
import { persistSelectedGame } from '../utils/selectedGame';
import { ChessGame } from '../types/game';

const isCustomAvatar = (url?: string | null) => Boolean(url?.startsWith('data:'));

const DashboardPage: React.FC = () => {
  const { currentUser, updateAvatar, setAvatarUrl } = useAuth();
  const navigate = useNavigate();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<PlayerAnalysisProfile | null>(null);
  const [platform, setPlatform] = useState<'lichess' | 'chess.com'>('lichess');
  const [username, setUsername] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [progress, setProgress] = useState<ReportGenerationProgress | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isReportPopupOpen, setIsReportPopupOpen] = useState(false);
  const [chessAvatarUrl, setChessAvatarUrl] = useState<string | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [liveRatings, setLiveRatings] = useState<{
    rapid: number | null;
    bullet: number | null;
    blitz: number | null;
    puzzle: number | null;
  }>({ rapid: null, bullet: null, blitz: null, puzzle: null });

  useEffect(() => {
    let isMounted = true;

    profileAnalysisService
      .loadProfile(currentUser?.id)
      .then((savedProfile) => {
        if (!isMounted) return;
        setProfile(savedProfile);
        if (savedProfile) {
          setPlatform(savedProfile.platform);
          setUsername(savedProfile.username);
        }
        setIsLoadingProfile(false);
      })
      .catch((loadError) => {
        console.error('Error loading dashboard profile:', loadError);
        if (isMounted) {
          setError('Could not load your saved analysis profile.');
          setIsLoadingProfile(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [currentUser?.id]);

  const report = profile?.report || null;

  useEffect(() => {
    let isMounted = true;

    const loadChessAvatar = async () => {
      if (!profile?.username || profile.platform !== 'chess.com') {
        setChessAvatarUrl(null);
        return;
      }

      const avatarKey = `pnp_chess_avatar:${profile.username}`;
      const savedAvatar = localStorage.getItem(avatarKey);
      if (savedAvatar !== null) {
        if (isMounted) setChessAvatarUrl(savedAvatar || null);
        return;
      }
      try {
        const response = await fetch(`https://api.chess.com/pub/player/${profile.username}`);
        if (!response.ok) {
          if (isMounted) setChessAvatarUrl(null);
          return;
        }
        const data = await response.json();
        if (isMounted) {
          const avatar = typeof data?.avatar === 'string' ? data.avatar : null;
          setChessAvatarUrl(avatar);
          localStorage.setItem(avatarKey, avatar || '');
        }
      } catch (avatarError) {
        console.error('Could not load chess.com avatar:', avatarError);
        if (isMounted) {
          setChessAvatarUrl(null);
        }
      }
    };

    loadChessAvatar();

    return () => {
      isMounted = false;
    };
  }, [profile?.platform, profile?.username]);

  const liveRatingsKey = `pnp_live_ratings:${profile?.platform}:${profile?.username}`;
  // Remember fetched ratings so revisiting the dashboard does not ask the chess site again.
  useEffect(() => {
    if (!profile?.username) return;
    if (Object.values(liveRatings).every((value) => value === null)) return;
    try {
      const saved = JSON.parse(localStorage.getItem(liveRatingsKey) || 'null');
      if (saved && JSON.stringify(saved.ratings) === JSON.stringify(liveRatings)) return;
      localStorage.setItem(liveRatingsKey, JSON.stringify({ at: Date.now(), ratings: liveRatings }));
    } catch {
      /* storage blocked */
    }
  }, [liveRatings, liveRatingsKey, profile?.username]);

  // Pull live ratings from Chess.com / Lichess so "Current Rapid" is the real rating
  useEffect(() => {
    let isMounted = true;
    const emptyRatings = { rapid: null, bullet: null, blitz: null, puzzle: null };

    const chessComPuzzleRating = (
      tactics:
        | {
            last?: { rating?: number };
            highest?: { rating?: number };
            lowest?: { rating?: number };
          }
        | undefined
    ): number | null => {
      const last = tactics?.last?.rating;
      const highest = tactics?.highest?.rating;
      const lowest = tactics?.lowest?.rating;
      const unusedDefault = highest === 400 && lowest === 400;
      if (typeof last === 'number' && last > 0) return Math.round(last);
      if (!unusedDefault && typeof highest === 'number' && highest > 0) return Math.round(highest);
      if (!unusedDefault && typeof lowest === 'number' && lowest > 0) return Math.round(lowest);
      return null;
    };

    const loadLiveRatings = async () => {
      if (!profile?.username) {
        if (isMounted) setLiveRatings(emptyRatings);
        return;
      }
      try {
        const saved = JSON.parse(localStorage.getItem(liveRatingsKey) || 'null');
        if (saved && Date.now() - saved.at < 15 * 60 * 1000) {
          if (isMounted) setLiveRatings(saved.ratings);
          return;
        }
      } catch {
        /* fetch again */
      }

      try {
        if (profile.platform === 'chess.com') {
          const response = await fetch(
            `https://api.chess.com/pub/player/${encodeURIComponent(profile.username)}/stats`
          );
          if (!response.ok) {
            if (isMounted) setLiveRatings(emptyRatings);
            return;
          }
          const data = await response.json();
          if (!isMounted) return;
          setLiveRatings({
            rapid:
              typeof data?.chess_rapid?.last?.rating === 'number'
                ? data.chess_rapid.last.rating
                : null,
            bullet:
              typeof data?.chess_bullet?.last?.rating === 'number'
                ? data.chess_bullet.last.rating
                : null,
            blitz:
              typeof data?.chess_blitz?.last?.rating === 'number'
                ? data.chess_blitz.last.rating
                : null,
            puzzle: chessComPuzzleRating(data?.tactics),
          });
          return;
        }

        const response = await fetch(
          `https://lichess.org/api/user/${encodeURIComponent(profile.username)}`
        );
        if (!response.ok) {
          if (isMounted) setLiveRatings(emptyRatings);
          return;
        }
        const data = await response.json();
        if (!isMounted) return;
        const puzzle = data?.perfs?.puzzle?.rating;
        setLiveRatings({
          rapid: typeof data?.perfs?.rapid?.rating === 'number' ? data.perfs.rapid.rating : null,
          bullet: typeof data?.perfs?.bullet?.rating === 'number' ? data.perfs.bullet.rating : null,
          blitz: typeof data?.perfs?.blitz?.rating === 'number' ? data.perfs.blitz.rating : null,
          puzzle: typeof puzzle === 'number' && puzzle > 0 ? Math.round(puzzle) : null,
        });
      } catch (ratingsError) {
        console.error('Could not load live ratings:', ratingsError);
        if (isMounted) setLiveRatings(emptyRatings);
      }
    };

    loadLiveRatings();

    return () => {
      isMounted = false;
    };
  }, [liveRatingsKey, profile?.platform, profile?.username]);

  useEffect(() => {
    if (!chessAvatarUrl || !currentUser?.id) return;
    if (isCustomAvatar(currentUser.avatarUrl)) return;
    if (currentUser.avatarUrl === chessAvatarUrl) return;
    void setAvatarUrl(chessAvatarUrl);
  }, [chessAvatarUrl, currentUser?.id, currentUser?.avatarUrl, setAvatarUrl]);

  const displayAvatarUrl = isCustomAvatar(currentUser?.avatarUrl)
    ? currentUser?.avatarUrl
    : chessAvatarUrl || currentUser?.avatarUrl || null;

  const handleAvatarClick = () => {
    if (isUploadingAvatar) return;
    avatarInputRef.current?.click();
  };

  const handleAvatarFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setIsUploadingAvatar(true);
    setError(null);
    try {
      await updateAvatar(file);
      setMessage('Profile picture updated.');
    } catch (avatarError) {
      setError(
        avatarError instanceof Error ? avatarError.message : 'Could not update profile picture.'
      );
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const userGames = useMemo(() => profile?.games || [], [profile?.games]);

  const getIsUserWhite = (game: any) => {
    if (!profile?.username) return true;
    return game.white?.name?.trim().toLowerCase() === profile.username.trim().toLowerCase();
  };

  const getUserRating = (game: any) => {
    return getIsUserWhite(game) ? game.white?.rating : game.black?.rating;
  };

  const getOpponentRating = (game: any) => {
    return getIsUserWhite(game) ? game.black?.rating : game.white?.rating;
  };

  const getOpponentName = (game: any) => {
    const opponent = getIsUserWhite(game) ? game.black?.name : game.white?.name;
    if (!opponent || opponent === 'Unknown') return 'Opponent';
    return opponent;
  };

  const getGameResult = (game: any) => {
    if (game.result === '1/2-1/2') return 'Draw';
    const userWhite = getIsUserWhite(game);
    const isWin = (userWhite && game.result === '1-0') || (!userWhite && game.result === '0-1');
    return isWin ? 'Win' : 'Loss';
  };

  const wins = userGames.filter((game) => getGameResult(game) === 'Win').length;
  const draws = userGames.filter((game) => getGameResult(game) === 'Draw').length;
  const losses = userGames.filter((game) => getGameResult(game) === 'Loss').length;

  const classifyTimeControl = (timeControl?: string): 'bullet' | 'blitz' | 'rapid' | 'other' => {
    if (!timeControl) return 'other';
    const normalized = timeControl.toLowerCase().trim();
    if (normalized.includes('bullet')) return 'bullet';
    if (normalized.includes('blitz')) return 'blitz';
    if (normalized.includes('rapid')) return 'rapid';

    const plusMatch = normalized.match(/(\d+)\+(\d+)/);
    const baseMatch = normalized.match(/^(\d+)$/);
    if (!plusMatch && !baseMatch) return 'other';

    let base = plusMatch ? parseInt(plusMatch[1], 10) : parseInt(baseMatch![1], 10);
    const increment = plusMatch ? parseInt(plusMatch[2], 10) : 0;
    if (Number.isNaN(base)) return 'other';

    const baseMinutes = base >= 60 ? base / 60 : base;
    const incrementSeconds = increment;
    const estimatedMinutes = baseMinutes + (40 * incrementSeconds) / 60;

    if (estimatedMinutes < 3) return 'bullet';
    if (estimatedMinutes < 10) return 'blitz';
    if (estimatedMinutes < 60) return 'rapid';
    return 'other';
  };

  const gamesByNewest = useMemo(() => {
    return [...userGames].sort((a, b) => {
      const aTime = Date.parse(a.date) || 0;
      const bTime = Date.parse(b.date) || 0;
      return bTime - aTime;
    });
  }, [userGames]);

  const ratingFromRecentGames = (kind: 'bullet' | 'blitz' | 'rapid') => {
    const match = gamesByNewest.find(
      (game) =>
        classifyTimeControl(game.timeControl) === kind && typeof getUserRating(game) === 'number'
    );
    return match ? getUserRating(match) ?? null : null;
  };

  const gameStats = {
    wins,
    draws,
    losses,
    rapidRating: liveRatings.rapid ?? ratingFromRecentGames('rapid'),
    bulletRating: liveRatings.bullet ?? ratingFromRecentGames('bullet'),
    blitzRating: liveRatings.blitz ?? ratingFromRecentGames('blitz'),
    puzzleRating: liveRatings.puzzle,
    winRate: userGames.length ? Math.round((wins / userGames.length) * 100) : 0,
  };

  // Persist dashboard stats to Firestore
  useEffect(() => {
    if (!currentUser?.id || !profile) return;

    void userDataService.saveStats({
      userId: currentUser.id,
      platform: profile.platform,
      username: profile.username,
      ratings: {
        rapid: gameStats.rapidRating,
        blitz: gameStats.blitzRating,
        bullet: gameStats.bulletRating,
        puzzle: gameStats.puzzleRating,
      },
      wins: gameStats.wins,
      losses: gameStats.losses,
      draws: gameStats.draws,
      winRate: gameStats.winRate,
      gamesCount: userGames.length,
      averageAccuracy: profile.report?.executiveSummary?.averageAccuracy ?? null,
      lastReportId: profile.report?.id ?? null,
      updatedAt: new Date().toISOString(),
    });
  }, [
    currentUser?.id,
    gameStats.blitzRating,
    gameStats.bulletRating,
    gameStats.draws,
    gameStats.losses,
    gameStats.puzzleRating,
    gameStats.rapidRating,
    gameStats.winRate,
    gameStats.wins,
    profile,
    userGames.length,
  ]);

  const saveAndAnalyze = async (request: GameReportRequest) => {
    if (!currentUser?.id || !request.username.trim()) return;

    setIsRefreshing(true);
    setError(null);
    setMessage(null);
    setProgress({
      stage: 'fetching',
      message: 'Starting report…',
      progress: 3,
    });
    profileAnalysisService.setProgressCallback(setProgress);

    try {
      const username = request.username.trim();
      const needsNewProfile =
        !profile ||
        profile.username.trim().toLowerCase() !== username.toLowerCase() ||
        profile.platform !== request.platform;

      const result = needsNewProfile
        ? await profileAnalysisService.setupProfile({
            userId: currentUser.id,
            platform: request.platform,
            username,
            gameCount: request.gameCount,
            rated: request.rated,
            allGames: false,
            generateReport: true,
          })
        : await profileAnalysisService.generateProfileReport(currentUser.id, {
            gameCount: request.gameCount,
            rated: request.rated,
          });

      setProfile(result.profile);
      setPlatform(result.profile.platform);
      setUsername(result.profile.username);
      setMessage(
        `Report ready · analyzed ${result.profile.report?.gameCount ?? request.gameCount} games` +
          (result.newGamesCount > 0
            ? ` · synced ${result.newGamesCount} new game${result.newGamesCount === 1 ? '' : 's'}`
            : '')
      );
    } catch (setupError) {
      setError(setupError instanceof Error ? setupError.message : 'Could not generate report.');
    } finally {
      setProgress(null);
      setIsRefreshing(false);
    }
  };

  const refreshAnalysis = async () => {
    if (!currentUser?.id) return;

    setIsRefreshing(true);
    setError(null);
    setMessage(null);
    setProgress({
      stage: 'fetching',
      message: 'Importing your full chess game history…',
      progress: 15,
    });
    profileAnalysisService.setProgressCallback(setProgress);

    try {
      const result = await profileAnalysisService.refreshProfile(currentUser.id);
      setProfile(result.profile);
      const total = result.profile.games.length;
      setMessage(
        total === 0
          ? 'No games found for this account.'
          : result.newGamesCount === 0
          ? `Archive up to date · ${total} game${total === 1 ? '' : 's'} stored.`
          : `Synced ${result.newGamesCount} new game${
              result.newGamesCount === 1 ? '' : 's'
            } · ${total} total now stored.`
      );
    } catch (refreshError) {
      setError(refreshError instanceof Error ? refreshError.message : 'Could not refresh games.');
    } finally {
      setProgress(null);
      setIsRefreshing(false);
    }
  };

  /* ---------- practice, leaderboard, opponent prep and learning progress ---------- */
  const [practiceStats, setPracticeStats] = useState<PracticeStats | null>(null);
  const [practiceRating, setPracticeRating] = useState<number | null>(null);
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [opponents, setOpponents] = useState<ChessReport[]>([]);

  useEffect(() => {
    if (!currentUser?.id) return;
    let alive = true;
    const userId = currentUser.id;
    Promise.allSettled([
      getPracticeStats(userId),
      getUserPuzzleRating(userId),
      getLeaderboard('weekly', 50),
      userDataService.loadOpponentReports(userId)
    ]).then(([stats, rating, board, opps]) => {
      if (!alive) return;
      if (stats.status === 'fulfilled') setPracticeStats(stats.value);
      if (rating.status === 'fulfilled') setPracticeRating(rating.value);
      if (board.status === 'fulfilled') setLeaders(board.value);
      if (opps.status === 'fulfilled') setOpponents(opps.value);
    });
    return () => {
      alive = false;
    };
  }, [currentUser?.id]);

  const myRank = leaders.findIndex((entry) => entry.userId === currentUser?.id);
  const lastOpponent = useMemo(
    () =>
      [...opponents].sort(
        (a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime()
      )[0] || null,
    [opponents]
  );
  const learnDone = useMemo(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ppai_progress') || '{}');
      return Object.values(saved.mods || {}).filter((mod: any) => mod?.pass).length;
    } catch {
      return 0;
    }
  }, []);

  const firstName = (currentUser?.displayName || 'there').split(' ')[0];
  const coins = practiceStats?.points ?? 0;
  const streak = practiceStats?.currentStreak ?? 0;

  const stats: { label: string; value: React.ReactNode; icon: React.ElementType; tone: string }[] = [
    { label: 'Rapid', value: gameStats.rapidRating ?? '—', icon: Clock, tone: 'bg-sky-100 text-sky-700' },
    { label: 'Blitz', value: gameStats.blitzRating ?? '—', icon: Zap, tone: 'bg-yellow-100 text-yellow-700' },
    { label: 'Practice rating', value: practiceRating ?? '—', icon: Trophy, tone: 'bg-emerald-100 text-emerald-700' },
    { label: 'Streak', value: streak, icon: Flame, tone: 'bg-orange-100 text-orange-600' },
    { label: 'Coins', value: coins, icon: Coins, tone: 'bg-amber-100 text-amber-600' },
    { label: 'Win rate', value: userGames.length ? `${gameStats.winRate}%` : '—', icon: Percent, tone: 'bg-violet-100 text-violet-700' }
  ];

  const next: { title: string; detail: string; href: string; art: DashArtName; from: string; to: string }[] = [
    {
      title: 'Puzzles for your rating',
      detail: practiceStats
        ? `${practiceStats.solved} solved · ${practiceStats.dailyCompleted}/${practiceStats.dailyGoal} today`
        : 'Solve puzzles matched to your level',
      href: '/practice',
      art: 'rating',
      from: '#2f8a5b',
      to: '#123826'
    },
    {
      title: 'Fix your blunders',
      detail: 'Puzzles made from the mistakes in your own games',
      href: '/practice?tab=games',
      art: 'blunders',
      from: '#e2574c',
      to: '#8f2a20'
    },
    {
      title: 'Learning path',
      detail: learnDone ? `${learnDone} of 18 topics complete` : 'Lessons, examples and quizzes, level by level',
      href: '/learn',
      art: 'learn',
      from: '#3f84b5',
      to: '#173a5c'
    },
    {
      title: 'Opponent prep',
      detail: lastOpponent
        ? `Last: ${lastOpponent.username} · ${new Date(lastOpponent.generatedAt).toLocaleDateString()}`
        : 'Study a rival and practise against their style',
      href: '/analyze',
      art: 'opponent',
      from: '#8a68b8',
      to: '#3b2466'
    }
  ];

  const sectionTitle = 'text-sm font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-white/50';
  const panel = 'border-t border-slate-200 pt-5 dark:border-white/10';

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-6 overflow-x-hidden pb-10 sm:space-y-8">
      {/* Greeting */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarFileChange} />
          <button
            type="button"
            onClick={handleAvatarClick}
            disabled={isUploadingAvatar}
            aria-label="Change profile photo"
            className="group relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-primary-500/20 sm:h-14 sm:w-14"
          >
            {displayAvatarUrl ? (
              <img src={displayAvatarUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <DefaultAvatar className="h-full w-full" />
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-slate-950/55 text-white opacity-0 transition group-hover:opacity-100">
              <Camera className="h-4 w-4" />
            </span>
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Hi, {firstName}
            </h1>
            <p className="text-sm text-slate-500 dark:text-white/60">
              {profile ? `${profile.platform === 'chess.com' ? 'Chess.com' : 'Lichess'} · ${profile.username}` : 'Connect your chess account to see your games'}
              {myRank >= 0 && ` · #${myRank + 1} this week`}
            </p>
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          {profile && (
            <Button type="button" variant="outline" onClick={() => void refreshAnalysis()} disabled={isRefreshing} className="flex-1 sm:flex-none">
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Sync games
            </Button>
          )}
          <Button type="button" onClick={() => setIsReportPopupOpen(true)} className="flex-1 bg-primary-700 text-white hover:bg-primary-800 sm:flex-none">
            <FileText className="mr-2 h-4 w-4" />
            New report
          </Button>
        </div>
      </header>

      {progress && (
        <div className="rounded-xl bg-primary-50 p-3 text-sm text-primary-900 dark:bg-primary-500/15 dark:text-primary-100">
          <div className="mb-1.5 flex justify-between">
            <span>{progress.message}</span>
            <span>{progress.progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-primary-200 dark:bg-primary-900/60">
            <div className="h-1.5 rounded-full bg-primary-600" style={{ width: `${progress.progress}%` }} />
          </div>
        </div>
      )}
      {message && (
        <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4" /> {message}
        </p>
      )}
      {error && (
        <p className="flex items-center gap-2 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle className="h-4 w-4" /> {error}
        </p>
      )}

      {/* Numbers in one strip */}
      <section
        aria-label="Your numbers"
        className="grid grid-cols-3 divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-6 sm:divide-x"
      >
        {stats.map(({ label, value, icon: StatIcon, tone }) => (
          <div key={label} className="flex min-w-0 items-center gap-3 px-3 py-3 sm:px-4 sm:py-4">
            <span className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:flex ${tone}`}>
              <StatIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-slate-500 dark:text-white/55">{label}</p>
              <p className="font-display text-xl font-bold tabular-nums text-slate-900 dark:text-white sm:text-2xl">
                {isLoadingProfile && (label === 'Rapid' || label === 'Blitz') ? <Skeleton className="h-7 w-14" /> : value}
              </p>
            </div>
          </div>
        ))}
      </section>

      <BookClassBanner />

      {/* Where to go next, as pictures */}
      <section aria-label="Keep going">
        <h2 className={sectionTitle}>Keep going</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {next.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => navigate(item.href)}
              style={{ background: `linear-gradient(155deg, ${item.from}, ${item.to})`, ['--c-from' as string]: item.from }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl text-left text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="block h-36 px-4 pt-4 transition group-hover:scale-105">
                <DashArt name={item.art} />
              </span>
              <span className="flex flex-1 items-end justify-between gap-3 p-5 pt-2">
                <span className="min-w-0">
                  <span className="block text-lg font-extrabold leading-tight">{item.title}</span>
                  <span className="mt-1 block text-sm leading-snug text-white/85">{item.detail}</span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-1 group-hover:bg-white/30">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
        <div className="min-w-0 space-y-8 lg:space-y-10">
          {/* Report */}
          <section className={panel}>
            <div className="flex items-center justify-between">
              <h2 className={sectionTitle}>Your report</h2>
              {report && (
                <button type="button" onClick={() => navigate('/reports')} className="text-sm font-semibold text-primary-700 hover:underline dark:text-primary-300">
                  Full report
                </button>
              )}
            </div>
            {report ? (
              <div className="mt-3 space-y-4">
                <p className="text-sm text-slate-600 dark:text-white/65">
                  {report.executiveSummary.totalGames} games · {Math.round(report.executiveSummary.averageAccuracy)}% accuracy ·{' '}
                  {Math.round(report.executiveSummary.winRate)}% wins
                  {report.executiveSummary.favoriteOpenings[0] && ` · plays ${report.executiveSummary.favoriteOpenings[0]}`}
                </p>
                {report.recurringWeaknesses.slice(0, 3).map((weakness, index) => (
                  <div key={weakness.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{weakness.title}</p>
                      <p className="hidden text-sm text-slate-500 dark:text-white/55 sm:line-clamp-2">{weakness.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-white/55">
                No report yet. Press <b>New report</b> to analyse your recent games.
              </p>
            )}
          </section>

          {/* Recent games */}
          <section className={panel}>
            <h2 className={sectionTitle}>Recent games</h2>
            {gamesByNewest.length ? (
              <ul className="mt-2 divide-y divide-slate-200 dark:divide-white/10">
                {gamesByNewest.slice(0, 6).map((game, gameIndex) => {
                  const result = getGameResult(game);
                  return (
                    <li key={game.id} className={gameIndex >= 4 ? 'hidden sm:block' : undefined}>
                      <button
                        type="button"
                        onClick={() => {
                          persistSelectedGame(game as ChessGame);
                          navigate(`/game/${encodeURIComponent(game.id)}`, { state: { game } });
                        }}
                        className="flex w-full items-center gap-3 py-3 text-left text-sm hover:bg-slate-50 dark:hover:bg-white/5"
                      >
                        <span
                          className={`w-12 shrink-0 rounded-full py-0.5 text-center text-xs font-bold ${
                            result === 'Win'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                              : result === 'Loss'
                              ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                              : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-white/70'
                          }`}
                        >
                          {result}
                        </span>
                        <span className="min-w-0 flex-1 truncate font-medium text-slate-900 dark:text-white">
                          vs {getOpponentName(game)}
                          {getOpponentRating(game) ? ` (${getOpponentRating(game)})` : ''}
                        </span>
                        <span className="hidden truncate text-slate-500 dark:text-white/50 sm:block sm:max-w-[16rem]">
                          {game.opening?.name && game.opening.name !== 'Unknown' ? game.opening.name : ''}
                        </span>
                        <span className="shrink-0 text-xs text-slate-400">{game.date.slice(5)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-white/55">No games synced yet.</p>
            )}
          </section>
        </div>

        <aside className="min-w-0 space-y-8 lg:space-y-10">
          {/* Leaderboard */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className={sectionTitle}>This week</h2>
              <button type="button" onClick={() => navigate('/leaderboard')} className="text-sm font-semibold text-primary-700 hover:underline dark:text-primary-300">
                Leaderboard
              </button>
            </div>
            {leaders.length ? (
              <ol className="mt-3 space-y-1">
                {leaders.slice(0, 5).map((entry, index) => (
                  <li
                    key={entry.userId}
                    className={`${index >= 3 ? 'hidden sm:flex' : 'flex'} items-center gap-3 rounded-lg px-2 py-2 text-sm ${
                      entry.userId === currentUser?.id ? 'bg-primary-50 dark:bg-primary-500/15' : ''
                    }`}
                  >
                    <span className="w-5 text-center font-bold text-slate-400">{index + 1}</span>
                    <span className="min-w-0 flex-1 truncate font-medium text-slate-900 dark:text-white">{entry.displayName}</span>
                    <span className="tabular-nums text-slate-500 dark:text-white/55">{entry.points}</span>
                  </li>
                ))}
                {myRank >= 5 && (
                  <li className="flex items-center gap-3 rounded-lg bg-primary-50 px-2 py-2 text-sm dark:bg-primary-500/15">
                    <span className="w-5 text-center font-bold text-slate-400">{myRank + 1}</span>
                    <span className="flex-1 font-medium text-slate-900 dark:text-white">You</span>
                    <span className="tabular-nums text-slate-500">{leaders[myRank].points}</span>
                  </li>
                )}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-white/55">Solve a puzzle to get on the board.</p>
            )}
          </section>

          {/* Board look, used on every board */}
          <section className={panel}>
            <h2 className={sectionTitle}>Your board</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-white/50">Used on every board in the app.</p>
            <BoardPicker />
          </section>
        </aside>
      </div>

      <ReportPopup
        isOpen={isReportPopupOpen}
        onClose={() => setIsReportPopupOpen(false)}
        report={report}
        initialPlatform={platform}
        initialUsername={username}
        onSaveAndAnalyze={saveAndAnalyze}
        isRefreshing={isRefreshing}
        progress={progress}
        message={message}
        error={error}
      />
    </div>
  );
};

/** Board colours and piece set, with a small preview. */
const BoardPicker: React.FC = () => {
  const { prefs, setPrefs } = useBoardPrefs();
  const theme = BOARD_THEMES.find((t) => t.id === prefs.boardTheme) || BOARD_THEMES[0];
  const vars = {
    '--pnp-white': theme.whitePiece,
    '--pnp-black': theme.blackPiece,
    '--pnp-ink': theme.ink
  } as React.CSSProperties;
  const preview: (PieceCode | null)[] = ['br', 'bn', 'bk', null, null, 'wp', 'wq', 'wk'];

  return (
    <div className="mt-3 space-y-4">
      <div className="mx-1 grid max-w-xs grid-cols-4 overflow-hidden rounded-xl ring-4" style={{ ...vars, ['--tw-ring-color' as string]: theme.frame }}>
        {preview.map((piece, index) => (
          <div
            key={index}
            className="flex aspect-square items-center justify-center"
            style={{ background: (index + Math.floor(index / 4)) % 2 ? theme.dark : theme.light }}
          >
            {piece && <PawnsposesPiece piece={piece} set={prefs.pieceSet} className="h-[82%] w-[82%]" />}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Board colours">
        {BOARD_THEMES.map((item) => (
          <button
            key={item.id}
            type="button"
            title={item.name}
            aria-label={item.name}
            aria-pressed={item.id === prefs.boardTheme}
            onClick={() => setPrefs({ boardTheme: item.id })}
            className={`h-9 w-9 rounded-full border-2 transition ${item.id === prefs.boardTheme ? 'border-slate-900 dark:border-white' : 'border-transparent'}`}
            style={{ background: `conic-gradient(${item.dark} 25%, ${item.light} 0 50%, ${item.dark} 0 75%, ${item.light} 0)` }}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Piece style">
        {PIECE_SETS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === prefs.pieceSet}
            onClick={() => setPrefs({ pieceSet: item.id })}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              item.id === prefs.pieceSet
                ? 'border-primary-700 bg-primary-700 text-white'
                : 'border-slate-200 text-slate-700 hover:border-primary-600 dark:border-white/15 dark:text-white/75'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
