import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, LayoutDashboard, LogIn, Puzzle, SearchCheck, Swords } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Reveal } from './Motion';

/* Small drawings of each screen. The numbers in them are only examples. */
const Dashboard = () => (
  <div className="grid w-full grid-cols-3 gap-2">
    {[['Rating', '1240'], ['Streak', '7 days'], ['Win rate', '58%']].map(([label, value]) => (
      <div key={label} className="rounded-xl bg-white px-2 py-2.5 text-center shadow-sm">
        <p className="text-[11px] text-gray-500">{label}</p>
        <p className="text-sm font-bold text-gray-900 sm:text-base">{value}</p>
      </div>
    ))}
    <div className="col-span-3 flex h-16 items-end gap-1.5 rounded-xl bg-white p-3 shadow-sm">
      {[30, 42, 38, 55, 50, 68, 64, 82, 78, 96].map((height, i) => (
        <span key={i} className="flex-1 rounded-sm bg-primary-600" style={{ height: `${height}%` }} />
      ))}
    </div>
  </div>
);

const Puzzles = () => (
  <div className="w-full space-y-2">
    {[['From your own game', 'bg-rose-500'], ['Matched to your rating', 'bg-amber-500'], ['Hint, then answer', 'bg-emerald-600']].map(([label, dot]) => (
      <p key={label} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-gray-800 shadow-sm">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />{label}
      </p>
    ))}
  </div>
);

const Review = () => (
  <div className="w-full space-y-2.5 rounded-xl bg-white p-3 shadow-sm">
    {[['Opening', 'w-[85%]', 'bg-emerald-600'], ['Middlegame', 'w-[48%]', 'bg-rose-500'], ['Endgame', 'w-[70%]', 'bg-amber-500']].map(([label, width, color]) => (
      <div key={label}>
        <p className="text-[11px] font-semibold text-gray-600">{label}</p>
        <div className="mt-1 h-2 rounded-full bg-gray-100"><div className={`h-2 rounded-full ${width} ${color}`} /></div>
      </div>
    ))}
  </div>
);

const Study = () => (
  <div className="flex w-full flex-wrap justify-center gap-2">
    {['Openings', 'Tactics', 'Strategy', 'Endgames'].map((label, i) => (
      <p key={label} className="w-[46%] rounded-xl bg-white px-2 py-3 text-center text-xs font-semibold text-gray-800 shadow-sm">
        <span className="mb-1 block text-2xl leading-none text-primary-800">{['♙', '♘', '♗', '♔'][i]}</span>{label}
      </p>
    ))}
  </div>
);

const Opponent = () => (
  <div className="flex w-full items-center justify-center gap-3">
    {[['♔', 'You'], ['♚', 'Bot of your opponent']].map(([glyph, label], i) => (
      <React.Fragment key={label}>
        {i === 1 && <span className="text-xs font-bold text-gray-400">VS</span>}
        <p className="flex-1 rounded-xl bg-white px-2 py-3 text-center text-xs font-semibold text-gray-800 shadow-sm">
          <span className="mb-1 block text-3xl leading-none">{glyph}</span>{label}
        </p>
      </React.Fragment>
    ))}
  </div>
);

const FEATURES = [
  { title: 'Your dashboard', text: 'Ratings, streak and progress at a glance.', icon: LayoutDashboard, art: Dashboard, span: 'lg:col-span-3' },
  { title: 'Puzzle trainer', text: 'Solve the positions you actually got wrong.', icon: Puzzle, art: Puzzles, span: 'lg:col-span-3' },
  { title: 'Game review', text: 'See which part of the game is costing you.', icon: SearchCheck, art: Review, span: 'lg:col-span-2' },
  { title: 'Study library', text: 'Lessons by topic, picked for your level.', icon: GraduationCap, art: Study, span: 'lg:col-span-2' },
  { title: 'Opponent prep', text: 'Practise against your next opponent’s openings.', icon: Swords, art: Opponent, span: 'sm:col-span-2 lg:col-span-2' }
];

export const StudentArea: React.FC = () => {
  const { currentUser } = useAuth();
  return (
    <>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {FEATURES.map(({ title, text, icon: Icon, art: Art, span }, index) => (
          <Reveal key={title} delay={index * 70} className={span}>
            <article className="flex h-full flex-col rounded-3xl border border-black/[0.08] bg-white p-5">
              <div className="flex min-h-[9.5rem] items-center rounded-2xl bg-[#f2f4ee] p-4" aria-hidden="true"><Art /></div>
              <h3 className="mt-4 flex items-center gap-2 text-lg font-bold">
                <Icon className="h-5 w-5 text-primary-700" />{title}
              </h3>
              <p className="mt-1 text-base leading-7 text-gray-600">{text}</p>
            </article>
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
