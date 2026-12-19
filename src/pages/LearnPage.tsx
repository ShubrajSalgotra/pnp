import React, { useEffect } from 'react';
import { PawnsposesAI } from '../pawnsposes-ai';
import '../pawnsposes-ai/pawnsposes-ai.css';
import { useBooking } from '../components/booking/BookingContext';

const LINKS = { book: '/#book-demo', whatsapp: '917895108392' };

/** Learning path, board examples and puzzles. Open to everyone, before or after login; follows the dark theme once signed in. */
const LearnPage: React.FC = () => {
  const openBooking = useBooking();

  // "Book a free class" links open the form here instead of leaving the lesson.
  const onClick = (event: React.MouseEvent) => {
    if (!(event.target as Element).closest('a[href$="#book-demo"]')) return;
    event.preventDefault();
    openBooking();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="landing-font min-h-screen bg-white dark:bg-slate-950" onClickCapture={onClick}>
      <PawnsposesAI syncHash links={LINKS} engineUrl="/stockfish/stockfish.js" />
    </div>
  );
};

export default LearnPage;
