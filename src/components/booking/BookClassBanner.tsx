import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { BookingArt } from './BookingArt';
import { useBooking } from './BookingContext';

/** Invitation for signed-in students to book a free class. */
export const BookClassBanner: React.FC = () => {
  const openBooking = useBooking();
  return (
    <section className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-primary-900 px-5 py-4 text-white">
      <BookingArt step={1} className="hidden h-20 w-auto sm:block" />
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-bold">Want a coach to look at your games?</h2>
        <p className="text-sm text-white/75">Book a free one-to-one class · 30 min</p>
      </div>
      <button type="button" onClick={openBooking} className="inline-flex items-center gap-2 rounded-full bg-[#e7ac20] px-5 py-2.5 text-sm font-bold text-[#2a1d00] transition hover:bg-[#f0b52a]">
        <CalendarPlus className="h-4 w-4" />
        Book free class
      </button>
    </section>
  );
};
