import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Public address of the site. Used for canonical links and social previews. */
export const SITE_URL = 'https://pawnsposes.com';

interface Meta {
  title: string;
  description: string;
}

/** Pages that search engines should index. Every other route is marked noindex. */
const INDEXED: Record<string, Meta> = {
  '/': {
    title: 'Pawnsposes | Online Chess Coaching for Kids & Adults',
    description:
      'Chess coaching built on your own games. Book a free demo class, get game analysis, puzzles and a clear improvement plan for kids, tournament players and adults.'
  },
  '/learn': {
    title: 'Learn Chess Free: Lessons, Examples & Quizzes | Pawnsposes',
    description:
      'A free chess course from first move to FIDE events: 4 levels and 18 topics with lessons, board examples, practice and quizzes. Pick your level and learn at your own pace.'
  },
  '/practice-hub': {
    title: 'Free Chess Puzzles by Topic | Pawnsposes',
    description:
      'Practise free chess puzzles by topic and rating: checkmates, forks, pins, skewers and more. Find the best move, get hints, and let the engine check your ideas.'
  },
  '/terms': {
    title: 'Terms of Service | Pawnsposes',
    description: 'The terms for booking chess lessons and using the Pawnsposes platform: lessons, fees, rescheduling, refunds, children and safety.'
  },
  '/privacy': {
    title: 'Privacy Policy | Pawnsposes',
    description: 'How Pawnsposes collects, uses and protects personal information, including children\'s information, and the choices you have.'
  },
  '/login': {
    title: 'Log in or Sign up | Pawnsposes',
    description:
      'Log in or create a free Pawnsposes account to save your progress, analyse your games and keep improving at chess.'
  }
};

const FALLBACK_TITLE = 'Pawnsposes';

const setTag = (selector: string, create: () => HTMLElement, attribute: string, value: string) => {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

const setMeta = (key: 'name' | 'property', name: string, content: string) =>
  setTag(
    `meta[${key}="${name}"]`,
    () => {
      const tag = document.createElement('meta');
      tag.setAttribute(key, name);
      return tag;
    },
    'content',
    content
  );

/** Keeps the title, description, canonical link and robots tag in step with the current page. */
const PageMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = INDEXED[pathname];
    const title = page?.title ?? FALLBACK_TITLE;
    const url = SITE_URL + (pathname === '/' ? '/' : pathname);

    document.title = title;
    setMeta('name', 'robots', page ? 'index, follow' : 'noindex, nofollow');
    if (!page) document.head.querySelector('link[rel="canonical"]')?.remove();
    if (page) {
      setMeta('name', 'description', page.description);
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', page.description);
      setMeta('property', 'og:url', url);
      setMeta('name', 'twitter:title', title);
      setMeta('name', 'twitter:description', page.description);
      setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
    }
  }, [pathname]);

  return null;
};

export default PageMeta;
