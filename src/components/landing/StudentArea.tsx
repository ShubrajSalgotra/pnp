import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, LayoutDashboard, LogIn, Puzzle, SearchCheck, Swords } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Reveal } from './Motion';

/* Small drawings of each screen. The numbers in them are only examples. */
const Dashboard = () => (
  <div className="w-full space-y-2">
    <div className="grid grid-cols-3 gap-2">
      {[
        ['Rating', '1240', '+36 this week', 'text-emerald-600', 'bg-emerald-100', '♛'],
        ['Streak', '7 days', 'Keep going', 'text-orange-600', 'bg-orange-100', '🔥'],
        ['Win rate', '58%', '▲ 4%', 'text-sky-600', 'bg-sky-100', '🏆']
      ].map(([label, value, note, noteColor, chip, glyph]) => (
        <div key={label} className="rounded-xl bg-white p-2.5 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
          <span className={`mb-1 flex h-6 w-6 items-center justify-center rounded-lg text-xs ${chip}`}>{glyph}</span>
          <p className="text-[10px] font-medium text-gray-500">{label}</p>
          <p className="text-sm font-extrabold text-gray-900">{value}</p>
          <p className={`truncate text-[10px] font-semibold ${noteColor}`}>{note}</p>
        </div>
      ))}
    </div>
    <div className="rounded-xl bg-white p-2.5 shadow-sm">
      <svg viewBox="0 0 200 50" className="h-14 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 42 L22 38 L44 40 L66 30 L88 33 L110 22 L132 26 L154 14 L176 17 L200 5 L200 50 L0 50 Z" fill="url(#dashFill)" />
        <path d="M0 42 L22 38 L44 40 L66 30 L88 33 L110 22 L132 26 L154 14 L176 17 L200 5" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <circle cx="200" cy="5" r="3.5" fill="#059669" />
      </svg>
    </div>
  </div>
);

const Puzzles = () => {
  const pieces: Record<number, string> = { 2: '♚', 6: '♟', 9: '♞', 12: '♜', 15: '♘' };
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex-shrink-0">
        <div className="grid h-[6.5rem] w-[6.5rem] grid-cols-4 overflow-hidden rounded-xl shadow-md ring-2 ring-white">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className={`flex items-center justify-center text-xl leading-none ${(Math.floor(i / 4) + i) % 2 ? 'bg-[#6f9a4f]' : 'bg-[#f0f0d4]'} ${i === 15 || i === 9 ? 'ring-2 ring-inset ring-amber-400 !bg-amber-200' : ''}`}
            >
              <span className={i === 15 ? 'text-gray-900' : i === 9 || i === 12 ? 'text-gray-900' : 'text-gray-800'}>{pieces[i]}</span>
            </span>
          ))}
        </div>
        <span className="absolute -right-2 -top-2 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">Mate in 2</span>
      </div>
      <div className="flex-1 space-y-1.5">
        {[
          ['From your own game', 'bg-rose-50 text-rose-700', 'bg-rose-500'],
          ['Matched to your rating', 'bg-amber-50 text-amber-700', 'bg-amber-500'],
          ['Hint, then answer', 'bg-emerald-50 text-emerald-700', 'bg-emerald-500']
        ].map(([label, tone, dot]) => (
          <p key={label} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-bold shadow-sm ${tone}`}>
            <span className={`h-2 w-2 flex-shrink-0 rounded-full ${dot}`} />{label}
          </p>
        ))}
      </div>
    </div>
  );
};

const Review = () => (
  <div className="flex w-full items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
    <div className="relative h-20 w-20 flex-shrink-0">
      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
        <circle cx="18" cy="18" r="14" fill="none" stroke="#f3f4f6" strokeWidth="5" />
        <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="5" strokeDasharray="30 88" strokeLinecap="round" />
        <circle cx="18" cy="18" r="14" fill="none" stroke="#f43f5e" strokeWidth="5" strokeDasharray="22 88" strokeDashoffset="-33" strokeLinecap="round" />
        <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="26 88" strokeDashoffset="-58" strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-sm font-extrabold leading-none text-gray-900">74<span className="text-[9px] font-semibold text-gray-500">accuracy</span></span>
    </div>
    <div className="flex-1 space-y-1.5">
      {[['Opening', 'bg-emerald-500', 'Great'], ['Middlegame', 'bg-rose-500', 'Needs work'], ['Endgame', 'bg-amber-500', 'Okay']].map(([label, dot, verdict]) => (
        <p key={label} className="flex items-center justify-between text-[11px] font-semibold text-gray-700">
          <span className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${dot}`} />{label}</span>
          <span className="text-gray-400">{verdict}</span>
        </p>
      ))}
    </div>
  </div>
);

const Study = () => (
  <div className="grid w-full grid-cols-2 gap-2">
    {[
      ['Openings', '♙', 'from-emerald-400 to-emerald-600', '12 lessons'],
      ['Tactics', '♘', 'from-amber-400 to-orange-500', '30 lessons'],
      ['Strategy', '♗', 'from-sky-400 to-blue-600', '18 lessons'],
      ['Endgames', '♔', 'from-violet-400 to-purple-600', '15 lessons']
    ].map(([label, glyph, grad, count]) => (
      <p key={label} className={`flex items-center gap-2 rounded-xl bg-gradient-to-br px-2.5 py-2.5 text-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 ${grad}`}>
        <span className="text-2xl leading-none drop-shadow">{glyph}</span>
        <span className="min-w-0 text-xs font-bold leading-tight">{label}<span className="block text-[10px] font-medium text-white/80">{count}</span></span>
      </p>
    ))}
  </div>
);

const Opponent = () => (
  <div className="w-full">
    <div className="flex items-center justify-center gap-2">
      <p className="flex-1 rounded-xl bg-white px-2 py-2.5 text-center text-xs font-bold text-gray-800 shadow-sm ring-2 ring-emerald-400">
        <span className="mb-0.5 block text-3xl leading-none text-emerald-700">♔</span>You
      </p>
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 text-[10px] font-extrabold text-white shadow">VS</span>
      <p className="flex-1 rounded-xl bg-gray-900 px-2 py-2.5 text-center text-xs font-bold text-white shadow-sm">
        <span className="mb-0.5 block text-3xl leading-none">♚</span>Opponent bot
      </p>
    </div>
    <p className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-center text-[11px] font-semibold text-orange-700 shadow-sm">Plays: Sicilian Defence · King’s Indian</p>
  </div>
);

const FEATURES = [
  { title: 'Your dashboard', text: 'Ratings, streak and progress at a glance.', icon: LayoutDashboard, art: Dashboard, span: 'lg:col-span-3', to: '/dashboard', panel: 'from-emerald-50 to-teal-100', chip: 'bg-emerald-100 text-emerald-700', cta: 'text-emerald-700', hover: 'hover:border-emerald-400' },
  { title: 'Puzzle trainer', text: 'Solve the positions you actually got wrong.', icon: Puzzle, art: Puzzles, span: 'lg:col-span-3', to: '/practice', panel: 'from-rose-50 to-amber-100', chip: 'bg-rose-100 text-rose-700', cta: 'text-rose-700', hover: 'hover:border-rose-400' },
  { title: 'Game review', text: 'See which part of the game is costing you.', icon: SearchCheck, art: Review, span: 'lg:col-span-2', to: '/dashboard', panel: 'from-sky-50 to-indigo-100', chip: 'bg-sky-100 text-sky-700', cta: 'text-sky-700', hover: 'hover:border-sky-400' },
  { title: 'Study library', text: 'Lessons by topic, picked for your level.', icon: GraduationCap, art: Study, span: 'lg:col-span-2', to: '/study', panel: 'from-violet-50 to-fuchsia-100', chip: 'bg-violet-100 text-violet-700', cta: 'text-violet-700', hover: 'hover:border-violet-400' },
  { title: 'Opponent prep', text: 'Practise against your next opponent’s openings.', icon: Swords, art: Opponent, span: 'sm:col-span-2 lg:col-span-2', to: '/analyze', panel: 'from-orange-50 to-yellow-100', chip: 'bg-orange-100 text-orange-700', cta: 'text-orange-700', hover: 'hover:border-orange-400' }
];

export const StudentArea: React.FC = () => {
  const { currentUser } = useAuth();
  return (
    <>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {FEATURES.map(({ title, text, icon: Icon, art: Art, span, to, panel, chip, cta, hover }, index) => (
          <Reveal key={title} delay={index * 70} className={span}>
            <Link to={currentUser ? to : '/login'} aria-label={`${title}: ${currentUser ? 'open' : 'log in to open'}`} className={`group flex h-full flex-col rounded-3xl border border-black/[0.08] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${hover} focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600`}>
              <div className={`flex min-h-[9.5rem] items-center rounded-2xl bg-gradient-to-br p-4 ${panel}`} aria-hidden="true"><Art /></div>
              <h3 className="mt-4 flex items-center gap-2.5 text-lg font-bold">
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${chip}`}><Icon className="h-[18px] w-[18px]" /></span>{title}
              </h3>
              <p className="mt-1 text-base leading-7 text-gray-600">{text}</p>
              <span className={`mt-auto flex items-center gap-1 pt-3 text-sm font-bold ${cta}`}>
                {currentUser ? 'Open' : 'Log in to start'}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 flex flex-col items-center gap-4 rounded-3xl bg-primary-900 px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:px-10 sm:text-left">
        <div>
          <p className="text-xl font-bold sm:text-2xl">{currentUser ? 'Your training is waiting.' : 'Already a student? Log in and start training.'}</p>
          {!currentUser && (
            <p className="mt-1 text-white/70">
              New here? <Link to="/register" className="font-semibold text-gold-200 underline">Create your account</Link>
            </p>
          )}
        </div>
        <Link to={currentUser ? '/dashboard' : '/login'} className="landing-button-secondary flex-shrink-0">
          <LogIn className="h-4 w-4" />
          {currentUser ? 'Go to dashboard' : 'Log in'}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </>
  );
};
