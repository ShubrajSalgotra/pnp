import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import PawnsposesChat, { type PawnsposesBooking } from './PawnsposesChat';

const COACHING_EMAIL = 'Pawnsposes@gmail.com';

const LEVELS = { new: 'Brand new', moves: 'Knows the moves', online: 'Plays online', tour: 'Plays tournaments' };
const GOALS = { fun: 'Learn and have fun', rating: 'Improve rating', tour: 'Win tournaments', school: 'School or club team' };

/** Emails a copy of the booking, so it arrives even if the visitor never presses send on WhatsApp. */
async function emailBooking(booking: PawnsposesBooking) {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${COACHING_EMAIL}`, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `Free demo booking (chat) from ${booking.name}`,
        _template: 'table',
        _captcha: 'false',
        name: booking.name,
        classFor: booking.who === 'me' ? 'Self (adult)' : 'Child',
        age: booking.age || 'Adult',
        level: LEVELS[booking.level],
        goal: GOALS[booking.goal],
        preferredTime: `${new Date(booking.at).toLocaleString()} (${booking.timeZone})`,
        whatsapp: `${booking.code} ${booking.phone}`
      })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.error('Could not email the chat booking', error);
  }
}

/** The booking bot, shown to visitors who are not signed in. */
const ChatAssistant: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (currentUser) return null;
  return <PawnsposesChat onBooked={emailBooking} onNavigate={navigate} hideHint={pathname === '/practice-hub'} />;
};

export default ChatAssistant;
