import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, Award, Check, CheckCircle2, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import './landing.css';

const COACHING_EMAIL = 'Pawnsposes@gmail.com';
/** How long the form waits for FormSubmit before thanking the visitor; the request itself keeps going. */
const MAX_WAIT_MS = 8000;

const countryCodes = [
  { code: '+1', name: '🇺🇸 +1' },
  { code: '+1', name: '🇨🇦 +1' },
  { code: '+91', name: '🇮🇳 +91' },
  { code: '+44', name: '🇬🇧 +44' },
  { code: '+61', name: '🇦🇺 +61' },
  { code: '+971', name: '🇦🇪 +971' },
  { code: '+65', name: '🇸🇬 +65' },
  { code: '+49', name: '🇩🇪 +49' },
  { code: '+33', name: '🇫🇷 +33' },
  { code: '+39', name: '🇮🇹 +39' },
  { code: '+34', name: '🇪🇸 +34' },
  { code: '+31', name: '🇳🇱 +31' },
  { code: '+41', name: '🇨🇭 +41' },
  { code: '+46', name: '🇸🇪 +46' },
  { code: '+47', name: '🇳🇴 +47' },
  { code: '+45', name: '🇩🇰 +45' },
  { code: '+353', name: '🇮🇪 +353' },
  { code: '+64', name: '🇳🇿 +64' },
  { code: '+27', name: '🇿🇦 +27' },
  { code: '+55', name: '🇧🇷 +55' },
  { code: '+52', name: '🇲🇽 +52' },
  { code: '+81', name: '🇯🇵 +81' },
  { code: '+82', name: '🇰🇷 +82' },
  { code: '+86', name: '🇨🇳 +86' },
  { code: '+852', name: '🇭🇰 +852' },
  { code: '+60', name: '🇲🇾 +60' },
  { code: '+63', name: '🇵🇭 +63' },
  { code: '+966', name: '🇸🇦 +966' },
  { code: '+974', name: '🇶🇦 +974' },
  { code: '+968', name: '🇴🇲 +968' },
  { code: '+965', name: '🇰🇼 +965' },
  { code: '+973', name: '🇧🇭 +973' },
  { code: '+92', name: '🇵🇰 +92' },
  { code: '+880', name: '🇧🇩 +880' },
  { code: '+94', name: '🇱🇰 +94' },
  { code: '+977', name: '🇳🇵 +977' },
  { code: '+20', name: '🇪🇬 +20' },
  { code: '+234', name: '🇳🇬 +234' },
  { code: '+254', name: '🇰🇪 +254' },
  { code: '+54', name: '🇦🇷 +54' },
  { code: '+56', name: '🇨🇱 +56' },
  { code: '+57', name: '🇨🇴 +57' }
];

/* Step 1: three quick taps before we ask for any contact details. */
const QUESTIONS = [
  { field: 'forWho', label: 'Who is the class for?', options: ['My child', 'Me'] },
  { field: 'ageGroup', label: "Player's age", options: ['Under 8', '8–12', '13–17', 'Adult'] },
  { field: 'level', label: 'Chess level', options: ['Just starting', 'Knows the moves', 'Plays online', 'Plays tournaments'] }
] as const;

const emptyForm = {
  forWho: '',
  ageGroup: '',
  level: '',
  name: '',
  chessPlatform: 'Chess.com',
  chessUsername: '',
  countryCode: '+1',
  whatsapp: ''
};

const fieldClass =
  'h-11 w-full rounded-xl border-gray-300 bg-white py-0 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:ring-primary-600 sm:text-sm';

const ctaClass =
  'inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#e7ac20] text-base font-bold text-[#2a1d00] transition hover:bg-[#f0b52a] disabled:cursor-not-allowed disabled:opacity-50';

type DemoRequest = {
  name: string;
  classFor: string;
  ageGroup: string;
  level: string;
  chessAccount: string;
  whatsapp: string;
};

/** Emails the request the same way the chat bot does: `keepalive` lets it finish even if the page closes. */
const emailRequest = async (request: DemoRequest) => {
  const response = await fetch(`https://formsubmit.co/ajax/${COACHING_EMAIL}`, {
    method: 'POST',
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      _subject: `Free demo request from ${request.name}`,
      _template: 'table',
      _captcha: 'false',
      ...request
    })
  });
  const result = await response.json();

  // the service sends success as the text "false", not only the boolean
  if (!response.ok || String(result.success) === 'false') {
    throw new Error(`Form service replied ${response.status}: ${result.message || 'no reason given'}`);
  }
};

interface DemoRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ open, onOpenChange }) => {
  const [contactForm, setContactForm] = useState(emptyForm);
  const [step, setStep] = useState<1 | 2>(1);
  const { currentUser } = useAuth();
  const answered = QUESTIONS.every(({ field }) => contactForm[field]);

  const goToDetails = () => {
    // A signed-in student booking for themselves need not type their name again.
    if (currentUser && contactForm.forWho === 'Me' && !contactForm.name) {
      setContactForm((current) => ({ ...current, name: currentUser.displayName || '' }));
    }
    setStep(2);
  };
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');
  /** Ready-written email with the same details, offered when the form service fails. */
  const [mailFallback, setMailFallback] = useState('');

  const updateContactField = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    // A finished request starts fresh next time; unsent typing is kept.
    if (!nextOpen && contactStatus !== 'sending') {
      setContactStatus('idle');
      setContactError('');
    }
    onOpenChange(nextOpen);
  };

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) {
      if (answered) goToDetails();
      return;
    }
    setContactStatus('sending');
    setContactError('');
    setMailFallback('');

    const trimmedName = contactForm.name.trim();
    const trimmedWhatsapp = contactForm.whatsapp.trim();
    const trimmedUsername = contactForm.chessUsername.trim();
    const fullWhatsappNumber = `${contactForm.countryCode} ${trimmedWhatsapp}`;

    if (!trimmedName || !trimmedWhatsapp) {
      setContactStatus('error');
      setContactError("Please fill in the player's name and a WhatsApp number.");
      return;
    }

    const digitsOnly = trimmedWhatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 5 || digitsOnly.length > 14) {
      setContactStatus('error');
      setContactError('Please enter a valid phone number for your selected country code.');
      return;
    }

    const request: DemoRequest = {
      name: trimmedName,
      classFor: contactForm.forWho,
      ageGroup: contactForm.ageGroup,
      level: contactForm.level,
      chessAccount: trimmedUsername ? `${contactForm.chessPlatform}: ${trimmedUsername}` : 'Not given',
      whatsapp: fullWhatsappNumber
    };

    try {
      // A reply that says "no" is shown as an error; a slow one is left to finish on its own.
      const sending = emailRequest(request);
      sending.catch((error) => console.error('Could not email the demo request:', error));
      await Promise.race([sending, new Promise((resolve) => window.setTimeout(resolve, MAX_WAIT_MS))]);

      setContactStatus('sent');
      setContactForm(emptyForm);
      setStep(1);
    } catch (error) {
      console.error(error);
      const details = [
        `Name: ${request.name}`,
        `Class for: ${contactForm.forWho}`,
        `Age group: ${contactForm.ageGroup}`,
        `Level: ${contactForm.level}`,
        `Chess account: ${trimmedUsername ? `${contactForm.chessPlatform}: ${trimmedUsername}` : 'Not given'}`,
        `WhatsApp: ${fullWhatsappNumber}`
      ].join('\n');
      setMailFallback(
        `mailto:${COACHING_EMAIL}?subject=${encodeURIComponent(`Free demo request from ${trimmedName}`)}&body=${encodeURIComponent(details)}`
      );
      setContactError('Please try again, or send it by email.');
      setContactStatus('error');
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="landing-modal-overlay fixed inset-0 z-[60] bg-[#0b1a12]/55 backdrop-blur-sm" />
        <Dialog.Content className="landing-font landing-modal fixed left-1/2 top-1/2 z-[61] flex max-h-[96vh] w-[calc(100vw-1.5rem)] max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none md:max-w-4xl">
          <aside className="relative hidden w-[38%] flex-shrink-0 bg-primary-900 md:block" aria-hidden="true">
            <img src="/achievements/arish_praharaj.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1a12] via-[#0b1a12]/80 to-transparent p-6 pt-20 text-white">
              <p className="text-lg font-bold leading-snug">Students making their moves count.</p>
              <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                {['Free demo class', 'Kids, tournament players and adults', 'Online, in-person or hybrid'].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check className="h-4 w-4 flex-shrink-0 text-gold-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Scrolls only if the screen is too short, e.g. with the phone keyboard open */}
          <div className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <Dialog.Close
              className="absolute right-3 top-3 rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
            <Dialog.Title className="pr-10 text-xl font-bold tracking-tight text-gray-950 sm:text-2xl">Book a free demo class</Dialog.Title>
            <Dialog.Description className="mt-1 pr-8 text-xs leading-5 text-gray-600 sm:text-sm [@media(max-height:680px)]:sr-only">
              30 min · 1-on-1 · Google Meet · No payment
            </Dialog.Description>

            {contactStatus === 'sent' ? (
              <div className="py-10 text-center sm:py-14" role="status">
                <CheckCircle2 className="mx-auto h-12 w-12 text-primary-600" />
                <p className="mt-4 text-lg font-semibold text-gray-950">Thanks. Your inquiry has been sent.</p>
                <p className="mt-2 text-sm text-gray-600">Our team will reach out to you in a few hours.</p>
                <p className="mt-6 text-sm font-semibold text-gray-900">For now, start learning free.</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                  <Link to="/learn" onClick={() => handleOpenChange(false)} className="landing-button-primary">
                    Start learning free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button type="button" onClick={() => handleOpenChange(false)} className="landing-button-secondary">
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-3 sm:mt-4">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-1.5 flex-1 rounded-full bg-primary-700" />
                  <span className={`h-1.5 flex-1 rounded-full ${step === 2 ? 'bg-primary-700' : 'bg-gray-200'}`} />
                  <span className="text-xs font-semibold text-gray-500">Step {step} of 2</span>
                </div>
                {step === 1 ? (
                  <div className="space-y-4">
                    {QUESTIONS.map(({ field, label, options }) => (
                      <fieldset key={field}>
                        <legend className="mb-2 text-sm font-semibold text-gray-900">{label}</legend>
                        <div className={`grid gap-2 ${field === 'ageGroup' ? 'grid-cols-4' : 'grid-cols-2'}`}>
                          {options.map((option) => (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={contactForm[field] === option}
                              onClick={() => setContactForm((current) => ({ ...current, [field]: option }))}
                              className={`min-h-[2.75rem] rounded-full border px-1 text-sm font-semibold transition ${
                                contactForm[field] === option
                                  ? 'border-primary-800 bg-primary-800 text-white'
                                  : 'border-gray-300 bg-white text-gray-800 hover:border-primary-700'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    ))}
                    {/* A separate key keeps the browser from submitting when this turns into the send button */}
                    <button key="next" type="button" disabled={!answered} onClick={goToDetails} className={ctaClass}>
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                <>
                <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary-900">
                  <Award className="h-4 w-4 flex-shrink-0 text-gold-600" />
                  Trained a FIDE Master &amp; national medalists
                </p>
                <div className="space-y-3">
                  <input
                    required
                    name="name"
                    aria-label="Player's name"
                    autoComplete="off"
                    value={contactForm.name}
                    onChange={updateContactField}
                    className={fieldClass}
                    placeholder="Player's name"
                  />

                  <div>
                    <div className="flex">
                      <select
                        name="chessPlatform"
                        aria-label="Chess platform"
                        value={contactForm.chessPlatform}
                        onChange={updateContactField}
                        className="h-11 w-[7.25rem] shrink-0 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 py-0 pl-3 pr-7 text-sm font-semibold text-gray-800 focus:border-primary-600 focus:ring-primary-600"
                      >
                        <option>Chess.com</option>
                        <option>Lichess</option>
                      </select>
                      <input
                        name="chessUsername"
                        aria-label="Chess username (optional)"
                        autoComplete="off"
                        value={contactForm.chessUsername}
                        onChange={updateContactField}
                        className={`min-w-0 !rounded-l-none ${fieldClass}`}
                        placeholder="Username (optional)"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">Lets the coach see their games before the class.</p>
                  </div>

                  <div className="flex">
                    <select
                      name="countryCode"
                      aria-label="Country code"
                      value={contactForm.countryCode}
                      onChange={updateContactField}
                      className="h-11 w-[6.25rem] shrink-0 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 py-0 pl-3 pr-7 text-sm font-semibold text-gray-800 focus:border-primary-600 focus:ring-primary-600"
                    >
                      {countryCodes.map((item, index) => (
                        <option key={`${item.code}-${index}`} value={item.code}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      type="tel"
                      name="whatsapp"
                      aria-label="WhatsApp number"
                      value={contactForm.whatsapp}
                      onChange={updateContactField}
                      className={`min-w-0 !rounded-l-none ${fieldClass}`}
                      placeholder="WhatsApp number"
                    />
                  </div>
                </div>

                <button key="send" type="submit" disabled={contactStatus === 'sending'} className={`mt-4 ${ctaClass}`}>
                  {contactStatus === 'sending' ? 'Sending...' : 'Book my free demo'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-2 text-center text-xs" aria-live="polite">
                  {contactStatus === 'error' ? (
                    <p className="font-medium text-red-600">
                      We could not send this right now. {contactError}
                      {mailFallback && (
                        <a href={mailFallback} className="ml-1 font-bold underline">
                          Email us
                        </a>
                      )}
                    </p>
                  ) : (
                    <p className="text-gray-500">
                      We'll WhatsApp you to pick a time. Your number is only used for this class.
                    </p>
                  )}
                </div>
                <button type="button" onClick={() => setStep(1)} className="mx-auto mt-2 flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-900">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                </>
                )}
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
