import React, { useEffect } from 'react';
import { PawnsposesAI } from '../pawnsposes-ai';
import '../pawnsposes-ai/pawnsposes-ai.css';

const LINKS = { book: '/#book-demo', whatsapp: '917895108392' };

/** Learning path, board examples and puzzles. Open to everyone, before or after login. */
const LearnPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="landing-font min-h-screen bg-white">
      <PawnsposesAI syncHash links={LINKS} engineUrl="/stockfish/stockfish.js" />
    </div>
  );
};

export default LearnPage;
