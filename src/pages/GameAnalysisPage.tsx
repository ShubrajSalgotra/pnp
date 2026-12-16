import React, { useEffect, useState } from 'react';
import { ArrowRight, Bot, FileSearch, Plus, Search } from 'lucide-react';
import { PawnsposesPiece } from '../components/chess/PawnsposesPiece';
import { ChessReport, GameReportRequest, ReportGenerationProgress } from '../types/report';
import { PlayerAnalysisProfile } from '../types/profileAnalysis';
import { useAuth } from '../contexts/AuthContext';
import { reportService } from '../services/reportService';
import { userDataService } from '../services/userDataService';
import { profileAnalysisService } from '../services/profileAnalysisService';
import OpponentDashboardPopup from '../components/OpponentDashboardPopup';
import { persistPracticeOpponent } from '../utils/practiceOpponent';
import { useNavigate } from 'react-router-dom';
import '../components/opponent/opponent.css';

/** Pieces on the dossier avatars, one after another. */
const AVATAR_PIECES = ['bn', 'bq', 'br', 'bb', 'bk'] as const;

/** Header colours of the opponent cards, one after another. */
const CARD_BANDS = ['from-emerald-600 to-teal-500', 'from-violet-600 to-indigo-500', 'from-amber-500 to-orange-500', 'from-sky-600 to-cyan-500'];

/** A small board under a magnifying glass: "study your opponent". */
const ScoutArt: React.FC = () => {
  const pieces: Record<number, 'wn' | 'bk' | 'bq' | 'wp' | 'bp'> = { 2: 'bk', 5: 'bp', 7: 'bq', 9: 'wn', 12: 'wp' };
  return (
    <div className="op-float relative h-44 w-52 shrink-0 sm:scale-125 sm:mr-10" aria-hidden="true">
      <div className="absolute left-2 top-2 grid h-40 w-40 -rotate-6 grid-cols-4 overflow-hidden rounded-2xl shadow-lg ring-4 ring-white/80">
        {Array.from({ length: 16 }, (_, index) => (
          <div
            key={index}
            className={`flex h-10 w-10 items-center justify-center ${(Math.floor(index / 4) + index) % 2 ? 'bg-emerald-600' : 'bg-emerald-50'}`}
          >
            {pieces[index] && <PawnsposesPiece piece={pieces[index]} fit className="h-9 w-9" />}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 100 100" className="absolute -bottom-1 right-0 h-28 w-28 drop-shadow-lg">
        <line x1="66" y1="66" x2="90" y2="90" stroke="#92400e" strokeWidth="11" strokeLinecap="round" />
        <circle cx="44" cy="44" r="30" fill="rgba(186, 230, 253, 0.35)" stroke="#f59e0b" strokeWidth="7" />
        <path d="M28 38 a18 18 0 0 1 16 -12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
};

const GameAnalysisPage: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [savedReports, setSavedReports] = useState<ChessReport[]>([]);
  const [activeReport, setActiveReport] = useState<ChessReport | null>(null);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState<ReportGenerationProgress | null>(null);
  const [analysisMessage, setAnalysisMessage] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [yourProfile, setYourProfile] = useState<PlayerAnalysisProfile | null>(null);

  const reviveReport = (report: ChessReport): ChessReport => ({
    ...report,
    generatedAt: report.generatedAt instanceof Date ? report.generatedAt : new Date(report.generatedAt),
  });

  useEffect(() => {
    let isMounted = true;

    const loadReports = async () => {
      if (!currentUser?.id) {
        if (isMounted) setSavedReports([]);
        return;
      }

      const reports = await userDataService.loadOpponentReports(currentUser.id);
      if (isMounted) setSavedReports(reports);
    };

    void loadReports();
    return () => {
      isMounted = false;
    };
  }, [currentUser?.id]);

  useEffect(() => {
    let isMounted = true;
    profileAnalysisService
      .loadProfile(currentUser?.id)
      .then((profile) => {
        if (isMounted) setYourProfile(profile);
      })
      .catch(() => {
        if (isMounted) setYourProfile(null);
      });
    return () => {
      isMounted = false;
    };
  }, [currentUser?.id]);

  const handleGenerateOpponentReport = async (request: GameReportRequest) => {
    if (!currentUser?.id) {
      setAnalysisError('Sign in to save opponent dossiers to your account.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisMessage(null);
    setAnalysisError(null);
    setAnalysisProgress(null);
    reportService.setProgressCallback(setAnalysisProgress);

    try {
      const report = await reportService.generateOpponentReport(request, {
        yourStrengths: yourProfile?.report?.executiveSummary.strengthAreas,
      });
      const normalizedReport = reviveReport({
        ...report,
        userId: currentUser.id,
      });
      const nextReports = await userDataService.upsertOpponentReport(currentUser.id, normalizedReport);
      await userDataService.saveReport(currentUser.id, normalizedReport, 'opponent');
      setSavedReports(nextReports);
      setActiveReport(normalizedReport);
      setAnalysisMessage(
        'Scouting dossier ready. Full opponent history will be fetched locally when you start Practice Bot.'
      );
    } catch (reportError) {
      setAnalysisError(reportError instanceof Error ? reportError.message : 'Could not analyze opponent.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const openNewReportPopup = () => {
    setActiveReport(null);
    setAnalysisMessage(null);
    setAnalysisError(null);
    setAnalysisProgress(null);
    setIsDashboardOpen(true);
  };

  const openExistingReport = (report: ChessReport) => {
    setActiveReport(report);
    setAnalysisMessage(null);
    setAnalysisError(null);
    setAnalysisProgress(null);
    setIsDashboardOpen(true);
  };

  const handlePracticeAgainstOpponent = (e: React.MouseEvent, report: ChessReport) => {
    e.stopPropagation();
    persistPracticeOpponent(report);
    navigate('/analyze/practice');
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 px-6 py-10 text-white shadow-xl sm:px-12">
        <span className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-2xl" aria-hidden="true" />
        <span className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-amber-300/20 blur-2xl" aria-hidden="true" />
        <div className="relative max-w-lg">
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Know your <span className="text-amber-300">opponent</span>
          </h1>
          <p className="mt-3 text-lg text-emerald-50/80">
            See how they play, then practise against a bot that plays like them.
          </p>
          <button
            type="button"
            onClick={openNewReportPopup}
            className="mt-6 inline-flex h-12 cursor-pointer items-center gap-2 rounded-2xl bg-amber-300 px-6 font-extrabold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-200"
          >
            <Plus className="h-5 w-5" />
            Scout new opponent
          </button>
        </div>
        <div className="relative">
          <ScoutArt />
        </div>
      </header>

      <ol className="grid gap-4 sm:grid-cols-3" aria-label="How it works">
        {[
          { icon: Search, title: 'Scout', text: 'Enter their username', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300' },
          { icon: FileSearch, title: 'Study', text: 'Read their openings and habits', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300' },
          { icon: Bot, title: 'Practise', text: 'Play the bot before the real game', tone: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300' },
        ].map(({ icon: Icon, title, text, tone }, index) => (
          <li
            key={title}
            className="op-in flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white">{title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Your opponents">
        {savedReports.map((report, index) => (
          <article
            key={report.id}
            onClick={() => openExistingReport(report)}
            className="op-in group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className={`flex items-center gap-4 bg-gradient-to-r px-5 py-4 ${CARD_BANDS[index % CARD_BANDS.length]}`}>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-md transition group-hover:-rotate-6 group-hover:scale-110">
                <PawnsposesPiece piece={AVATAR_PIECES[index % AVATAR_PIECES.length]} fit className="h-12 w-12" />
              </span>
              <div className="min-w-0 text-white">
                <h2 className="truncate font-display text-xl font-extrabold">{report.username}</h2>
                <p className="text-xs font-semibold text-white/80">
                  {report.platform} · {report.gameCount} games
                </p>
              </div>
            </div>

            <div className="p-5">
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Win rate</span>
                <span>{report.executiveSummary.winRate}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${report.executiveSummary.winRate}%` }} />
              </div>

              <p className="mt-3 truncate text-sm text-slate-600 dark:text-slate-400">
                {report.executiveSummary.favoriteOpenings?.[0] ?? 'Openings not known yet'}
              </p>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={(e) => handlePracticeAgainstOpponent(e, report)}
                  className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-bold text-white transition hover:bg-primary-700"
                >
                  <Bot className="h-4 w-4" />
                  Play bot
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openExistingReport(report);
                  }}
                  className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Report
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}

        <button
          type="button"
          onClick={openNewReportPopup}
          className="flex min-h-[14rem] cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-primary-500 hover:bg-primary-50/50 hover:text-primary-700 dark:border-slate-700 dark:hover:bg-primary-500/10"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md dark:bg-slate-800">
            <Plus className="h-7 w-7" />
          </span>
          <span className="font-bold">{savedReports.length === 0 ? 'Add your first opponent' : 'Add opponent'}</span>
        </button>
      </section>

      {/* Opponent Scout Modal */}
      <OpponentDashboardPopup
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        report={activeReport}
        onAnalyze={handleGenerateOpponentReport}
        isAnalyzing={isAnalyzing}
        progress={analysisProgress}
        message={analysisMessage}
        error={analysisError}
        yourProfile={yourProfile}
      />
    </div>
  );
};

export default GameAnalysisPage;
