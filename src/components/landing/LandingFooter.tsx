import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { SITE_CONTACT } from './landingContent';
import { scrollToSection } from './scrollToSection';

const sectionLinks = [
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Students', id: 'students' },
  { label: 'Plans', id: 'plans' },
  { label: 'FAQ', id: 'faq' }
];

const linkClass = 'text-sm text-gray-600 transition hover:text-primary-800';
const headingClass = 'text-xs font-semibold uppercase tracking-[0.16em] text-gray-400';

export const LandingFooter: React.FC<{ onBookDemo: () => void }> = ({ onBookDemo }) => (
  <footer className="border-t border-black/[0.07] bg-white">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
      <div className="col-span-2 lg:col-span-1">
        <div className="flex items-center gap-2.5">
          <img src="/pnp_logo.jpeg" alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover" />
          <span className="text-base font-bold tracking-tight text-gray-950">Pawnsposes</span>
        </div>
        <p className="mt-4 max-w-xs text-sm leading-6 text-gray-600">
          Chess coaching, game analysis and focused practice for students of all age groups.
        </p>
      </div>

      <nav aria-label="Page sections">
        <h2 className={headingClass}>Explore</h2>
        <ul className="mt-4 space-y-2.5">
          {sectionLinks.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={(event) => scrollToSection(event, item.id)} className={linkClass}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Account">
        <h2 className={headingClass}>Account</h2>
        <ul className="mt-4 space-y-2.5">
          <li><Link to="/login" className={linkClass}>Sign in</Link></li>
          <li><Link to="/register" className={linkClass}>Create account</Link></li>
          <li><button type="button" onClick={onBookDemo} className={linkClass}>Book free demo</button></li>
        </ul>
      </nav>

      <div className="col-span-2 sm:col-span-1">
        <h2 className={headingClass}>Contact</h2>
        <ul className="mt-4 space-y-3">
          <li>
            <a href={`mailto:${SITE_CONTACT.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
              <Mail className="h-4 w-4 text-primary-700" />
              {SITE_CONTACT.email}
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/${SITE_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} inline-flex items-center gap-2`}
            >
              <MessageCircle className="h-4 w-4 text-primary-700" />
              {SITE_CONTACT.whatsappDisplay}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-black/[0.07]">
      {/* Extra bottom space keeps the floating WhatsApp button off the text. */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pb-24 pt-5 text-xs text-gray-500 sm:px-8 sm:pb-5">
        <p>© {new Date().getFullYear()} Pawnsposes. All rights reserved.</p>
        <nav aria-label="Legal" className="flex gap-5">
          <Link to="/terms" className="transition hover:text-primary-800">Terms of Service</Link>
          <Link to="/privacy" className="transition hover:text-primary-800">Privacy Policy</Link>
        </nav>
      </div>
    </div>
  </footer>
);
