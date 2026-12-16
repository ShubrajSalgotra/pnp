import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DemoRequestModal } from '../landing/DemoRequestModal';

const DEMO_HASH = '#book-demo';

const BookingContext = createContext<() => void>(() => {});

/** Returns a function that opens the free class form over the current page. */
export const useBooking = () => useContext(BookingContext);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const openBooking = useCallback(() => setOpen(true), []);

  // Shared links such as /#book-demo open the form too.
  useEffect(() => {
    if (location.hash === DEMO_HASH) setOpen(true);
  }, [location.hash, location.key]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next && location.hash === DEMO_HASH) {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true, preventScrollReset: true });
    }
  };

  return (
    <BookingContext.Provider value={openBooking}>
      {children}
      <DemoRequestModal open={open} onOpenChange={onOpenChange} />
    </BookingContext.Provider>
  );
};
