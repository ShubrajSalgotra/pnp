import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PuzzlesPage from './PuzzlesPage';
import {
  getPracticePuzzles,
  getRecentPracticePuzzleIds,
  getUserPuzzleRating,
  selectPracticePuzzle,
} from '../services/practiceService';
import PracticePuzzleTrainer from '../components/PracticePuzzleTrainer';
import type { PracticePuzzle } from '../types/practice';
import { auth } from '../services/firebase';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/Button';

const SESSION_PUZZLES = 20;

/** Puzzles picked for the player's rating from the shared puzzle library. */
const RatingPractice: React.FC = () => {
  const [puzzles, setPuzzles] = useState<PracticePuzzle[]>([]);
  const [currentPuzzle, setCurrentPuzzle] = useState<PracticePuzzle | null>(null);
  const [userRating, setUserRating] = useState(1200);
  const [usedPuzzleIds, setUsedPuzzleIds] = useState<string[]>([]);
  const [puzzleNumber, setPuzzleNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const startPractice = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) {
      setError('Please sign in before starting Practice.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const [rating, allPuzzles, recentIds] = await Promise.all([
        getUserPuzzleRating(user.uid),
        getPracticePuzzles(),
        getRecentPracticePuzzleIds(user.uid),
      ]);

      setUserRating(rating);

      const firstPuzzle = selectPracticePuzzle(allPuzzles, rating, recentIds, []);

      if (!firstPuzzle) {
        setPuzzles(allPuzzles);
        setCurrentPuzzle(null);
        setError(`No Practice puzzle is currently matched to your rating (${rating}).`);
        return;
      }

      setPuzzles(allPuzzles);
      setUsedPuzzleIds([firstPuzzle.puzzleId]);
      setPuzzleNumber(1);
      setCurrentPuzzle(firstPuzzle);
    } catch (loadError) {
      console.error('Failed to start Practice:', loadError);
      setError('Practice puzzles could not be loaded. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void startPractice();
  }, [startPractice]);

  const handleNext = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const recentIds = await getRecentPracticePuzzleIds(user.uid);
      const nextPuzzle = selectPracticePuzzle(puzzles, userRating, recentIds, usedPuzzleIds);

      if (!nextPuzzle) {
        const restartPuzzle = selectPracticePuzzle(puzzles, userRating, recentIds, []);
        if (!restartPuzzle) {
          setError('No more suitable Practice puzzles are available right now.');
          return;
        }

        setUsedPuzzleIds([restartPuzzle.puzzleId]);
        setPuzzleNumber(1);
        setCurrentPuzzle(restartPuzzle);
        return;
      }

      setUsedPuzzleIds((previous) => [...previous, nextPuzzle.puzzleId]);
      setPuzzleNumber((number) => number + 1);
      setCurrentPuzzle(nextPuzzle);
    } catch (nextError) {
      console.error('Could not load next Practice puzzle:', nextError);
      setError('Could not load the next challenge.');
    }
  };

  const handleBack = () => {
    void startPractice();
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-3 border-slate-200 border-t-primary-600 dark:border-slate-800 dark:border-t-emerald-400" />
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
          Preparing your next tactical challenge…
        </p>
      </div>
    );
  }

  if (error || !currentPuzzle) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/90">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
            Practice Unavailable
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {error || 'No suitable puzzle could be found for your rating profile.'}
          </p>
          <Button
            type="button"
            onClick={() => void startPractice()}
            className="mt-6 w-full cursor-pointer bg-primary-600 hover:bg-primary-700 text-white"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <PracticePuzzleTrainer
      puzzle={currentPuzzle}
      puzzleNumber={puzzleNumber}
      totalPuzzles={Math.max(SESSION_PUZZLES, puzzles.length)}
      hasNextPuzzle={puzzles.length > 1}
      onBack={handleBack}
      onNext={handleNext}
    />
  );
};

const TABS = [
  { id: 'rating', label: 'For My Rating' },
  { id: 'games', label: 'From My Games (Blunder Fix)' }
] as const;

/** Practice has two sources: rated library puzzles, and puzzles made from the player's own mistakes. */
const PracticePage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'games' ? 'games' : 'rating';

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            {tab === 'rating' ? 'Puzzles matched to your rating' : 'Fix the mistakes from your games'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-white/60 sm:text-sm">
            {tab === 'rating'
              ? 'Solve to earn coins. When a puzzle is done, play on and the engine analyses every move.'
              : 'Positions from your own games where a better move was missed.'}
          </p>
        </div>
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5" role="tablist">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setParams(item.id === 'rating' ? {} : { tab: item.id }, { replace: true })}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === item.id
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-white/15 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {tab === 'rating' ? <RatingPractice /> : <PuzzlesPage direct />}
    </div>
  );
};

export default PracticePage;