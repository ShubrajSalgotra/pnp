// All landing page copy lives here, so text can be edited without touching layout.

export const SITE_CONTACT = {
  email: 'contact@pawnsposes.com',
  whatsappDisplay: '+91 78951 08392',
  whatsappNumber: '917895108392'
};

/** `caption` is shown under the 3D board; moves must match MOVES in createChessScene.ts. */
export const HERO_CAPTION = 'Starting position';

export const STEPS = [
  {
    title: 'Book a free demo',
    text: 'Tell us the age, current level and goals. We use the free demo to understand the student and suggest where to begin.',
    points: ['Kids, tournament players and adults', 'Online, in-person or hybrid'],
    caption: '1. e4 e5 · The game opens'
  },
  {
    title: 'We study the games',
    text: 'Recent games from Chess.com or Lichess are analysed to find the mistakes that keep coming back.',
    points: ['Openings, tactics and endgames', 'Playing style and weak areas'],
    caption: '2. Bc4 Nc6 · f7 is the weak square'
  },
  {
    title: 'You get a clear plan',
    text: 'Coaching focuses on what will make the biggest difference first, in plain language for students and parents.',
    points: ['One-to-one attention', 'Priorities matched to the level'],
    caption: '3. Qh5 Nf6?? · One mistake appears'
  },
  {
    title: 'Practise until it sticks',
    text: 'Puzzles and practice games built around those weak spots turn lessons into habits you can use at the board.',
    points: ['Puzzles from your own weaknesses', 'Progress you can track'],
    caption: '4. Qxf7# · Pattern learned'
  }
];

export const OFFERINGS = [
  {
    title: 'Personal coaching',
    text: 'Structured lessons for young learners, tournament players and adult improvers.'
  },
  {
    title: 'Game analysis',
    text: 'Your recent games become a short, practical list of what to work on next.'
  },
  {
    title: 'Focused practice',
    text: 'Puzzles, game review and opponent practice that match the student level.'
  }
];

// Order here is the order in the home page showcase. Wording follows the text on each photo.
export const ACHIEVEMENTS = [
  { name: 'Isaac Rajeev', achievement: 'Champion, 6/6 · LJCC Under 8', src: '/achievements/new/9.jpeg' },
  { name: 'Sofia-Maria Stangu', achievement: 'Romania National Junior Champion 2026', src: '/achievements/new/4.jpeg' },
  { name: 'Diego Christian Alfo', achievement: 'Winner · Torneo Autunnale Paolo Boi 2026', src: '/achievements/new/2.jpeg' },
  { name: 'Ayaana', achievement: '1st place · Phoenix Rising Tournament', src: '/achievements/new/8.jpeg' },
  { name: 'Arjun and Aaryan', achievement: 'Team bronze · Under 9, Nottinghamshire', src: '/achievements/new/5.jpeg' },
  { name: 'Sofia-Maria Stangu', achievement: '7/7 · National Youth Team Blitz 2026', src: '/achievements/new/3.jpeg' },
  { name: 'Arish', achievement: 'Represented England · European Youth 2026', src: '/achievements/new/7.jpeg' },
  { name: 'Diego Alfo', achievement: 'National Master norm achieved', src: '/achievements/new/1-poster.jpeg' },
  { name: 'Arish Praharaj', achievement: 'European Youth Chess Championships 2026', src: '/achievements/new/6.jpeg' },
  { name: 'Arin', achievement: 'U10 Champion · CSC Junior Grand Prix', src: '/achievements/new/15.jpeg' },
  { name: 'Dharrshant and Thaara', achievement: "Medal winners · Lotus's Kajang, Malaysia", src: '/achievements/new/10.jpeg' },
  { name: 'Diego', achievement: 'Champion · Torneo WE XVIII Kodokan', src: '/achievements/new/11.jpeg' },
  { name: 'Arin', achievement: 'Trophy and medal · CSC Grand Prix 2026', src: '/achievements/new/14.jpeg' },
  { name: 'Diego', achievement: '1st place · Open A, Messina 2026', src: '/achievements/new/12.jpeg' },
  { name: 'Arin', achievement: 'London Chess Classic 2026', src: '/achievements/new/13.jpeg' }
];

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    features: ['5 game analyses per month', 'Basic puzzle generation', 'Simple progress tracking']
  },
  {
    name: 'Premium',
    price: '$9.99',
    features: ['Unlimited game analyses', 'Advanced style detection', 'Weekly reports'],
    popular: true
  },
  {
    name: 'Coach',
    price: '$29.99',
    features: ['Manage students', 'Bulk analysis tools', 'Advanced reporting dashboard']
  }
];

export const FAQS = [
  {
    question: 'Who is the coaching for?',
    answer: 'Students of all age groups: under 8, 8–12, 13–17 and adult learners. Coaches and schools can also send an inquiry.'
  },
  {
    question: 'How do I book the free demo?',
    answer: 'Press “Book free demo”, fill in the short form and send it. Your request goes to Pawnsposes by email, and we get back to you with the next step.'
  },
  {
    question: 'Are classes online or in person?',
    answer: 'You can ask for online, in-person or hybrid classes. If you are not sure yet, choose that option in the form and we can talk it through.'
  },
  {
    question: 'Which level does the student need to be?',
    answer: 'Share the current level and goals in the message box. We use that to suggest the right starting point.'
  },
  {
    question: 'How does game analysis work?',
    answer: 'Create an account, import your games from Chess.com or Lichess, and the analysis highlights recurring mistakes and what to practise.'
  },
  {
    question: 'Can I try the platform for free?',
    answer: 'Yes. The Free plan includes 5 game analyses per month, basic puzzle generation and simple progress tracking.'
  }
];
