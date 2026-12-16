import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** The slim invitation that sits between the home page sections. */
export const StartLearning: React.FC = () => (
  <div className="border-t border-black/[0.07] bg-gold-100/40 px-5 py-6">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6">
      <p className="text-lg font-bold text-gray-950 sm:text-2xl">New to chess?</p>
      <Link to="/learn" className="landing-button-primary landing-button-large landing-button-gold-text">
        Start learning free
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
);
