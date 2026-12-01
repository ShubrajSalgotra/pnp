import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check, CheckCircle2, X } from 'lucide-react';

const COACHING_EMAIL = 'Pawnsposes@gmail.com';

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

const emptyForm = {
  name: '',
  email: '',
  countryCode: '+1',
  whatsapp: '',
  ageGroup: 'Under 8',
  interest: 'Personalized coaching',
  mode: 'Online',
  message: ''
};

const fieldClass =
  'h-10 w-full rounded-lg border-gray-300 bg-white py-0 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:ring-primary-600 sm:text-sm';
const labelClass = 'block text-xs font-semibold text-gray-700';

interface DemoRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ open, onOpenChange }) => {
  const [contactForm, setContactForm] = useState(emptyForm);
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');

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
    setContactStatus('sending');
    setContactError('');

    const trimmedName = contactForm.name.trim();
    const trimmedEmail = contactForm.email.trim();
    const trimmedWhatsapp = contactForm.whatsapp.trim();
    const fullWhatsappNumber = `${contactForm.countryCode} ${trimmedWhatsapp}`;

    if (!trimmedName || !trimmedEmail || !trimmedWhatsapp) {
      setContactStatus('error');
      setContactError('Please fill in all required fields (Name, Email, and WhatsApp number).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setContactStatus('error');
      setContactError('Please enter a valid email address (e.g., name@example.com).');
      return;
    }

    const digitsOnly = trimmedWhatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 5 || digitsOnly.length > 14) {
      setContactStatus('error');
      setContactError('Please enter a valid phone number for your selected country code.');
      return;
    }

    const subject = `Coaching request from ${trimmedName || 'Pawnsposes student'}`;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COACHING_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          _replyto: trimmedEmail,
          name: trimmedName,
          email: trimmedEmail,
          whatsapp: fullWhatsappNumber,
          ageGroup: contactForm.ageGroup,
          interest: contactForm.interest,
          preferredMode: contactForm.mode,
          message: contactForm.message
        })
      });
      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error('Contact form submission failed');
      }

      setContactStatus('sent');
      setContactForm(emptyForm);
    } catch (error) {
      console.error(error);
      setContactError('Please email us directly if this continues.');
      setContactStatus('error');
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="landing-modal-overlay fixed inset-0 z-[60] bg-[#0b1a12]/55 backdrop-blur-sm" />
        <Dialog.Content className="landing-font landing-modal fixed left-1/2 top-1/2 z-[61] flex max-h-[96vh] w-[calc(100vw-1.5rem)] max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none md:max-w-4xl">
          <aside className="relative hidden w-[38%] flex-shrink-0 bg-primary-900 md:block" aria-hidden="true">
            <img src="/achievements/arish_praharaj.jpeg" alt="" className="absolute inset-0 h-full w-full object-cover" />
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
            <Dialog.Title className="pr-10 text-xl font-bold tracking-tight text-gray-950 sm:text-2xl">Book a free demo</Dialog.Title>
            <Dialog.Description className="mt-1 pr-8 text-xs leading-5 text-gray-600 sm:text-sm [@media(max-height:680px)]:sr-only">
              Tell us the level and goals. We will suggest the next step.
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
                <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-y-3">
                  <label className={`${labelClass} col-span-2 sm:col-span-1`}>
                    Student or parent name <span className="text-red-500">*</span>
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      value={contactForm.name}
                      onChange={updateContactField}
                      className={`mt-1 ${fieldClass}`}
                      placeholder="Enter your name"
                    />
                  </label>
                  <label className={`${labelClass} col-span-2 sm:col-span-1`}>
                    Email <span className="text-red-500">*</span>
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={contactForm.email}
                      onChange={updateContactField}
                      className={`mt-1 ${fieldClass}`}
                      placeholder="you@example.com"
                    />
                  </label>
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor="demo-whatsapp" className={labelClass}>
                      WhatsApp number <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1 flex">
                      <select
                        name="countryCode"
                        aria-label="Country code"
                        value={contactForm.countryCode}
                        onChange={updateContactField}
                        className="h-10 w-[6.25rem] shrink-0 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 py-0 pl-2 pr-7 text-sm font-medium text-gray-700 focus:border-primary-600 focus:ring-primary-600"
                      >
                        {countryCodes.map((item, index) => (
                          <option key={`${item.code}-${index}`} value={item.code}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      <input
                        id="demo-whatsapp"
                        required
                        type="tel"
                        name="whatsapp"
                        value={contactForm.whatsapp}
                        onChange={updateContactField}
                        className={`min-w-0 !rounded-l-none ${fieldClass}`}
                        placeholder="Mobile number"
                      />
                    </div>
                  </div>
                  <label className={`${labelClass} col-span-1`}>
                    Age group
                    <select name="ageGroup" value={contactForm.ageGroup} onChange={updateContactField} className={`mt-1 ${fieldClass}`}>
                      <option>Under 8</option>
                      <option>8-12</option>
                      <option>13-17</option>
                      <option>Adult learner</option>
                      <option>Coach or school inquiry</option>
                    </select>
                  </label>
                  <label className={`${labelClass} col-span-1`}>
                    Class mode
                    <select name="mode" value={contactForm.mode} onChange={updateContactField} className={`mt-1 ${fieldClass}`}>
                      <option>Online</option>
                      <option>In-person</option>
                      <option>Hybrid</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label className={`${labelClass} col-span-2 sm:col-span-1`}>
                    Interested in
                    <select name="interest" value={contactForm.interest} onChange={updateContactField} className={`mt-1 ${fieldClass}`}>
                      <option>Personalized coaching</option>
                      <option>Trial class</option>
                      <option>Tournament preparation</option>
                      <option>Game analysis session</option>
                      <option>Group classes</option>
                    </select>
                  </label>
                  <label className={`${labelClass} col-span-2`}>
                    Message <span className="text-red-500">*</span>
                    <textarea
                      required
                      name="message"
                      value={contactForm.message}
                      onChange={updateContactField}
                      rows={2}
                      className="mt-1 block w-full resize-none rounded-lg border-gray-300 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:ring-primary-600 sm:text-sm"
                      placeholder="Current level, goals, preferred timings or questions."
                    />
                  </label>
                </div>

                <button type="submit" disabled={contactStatus === 'sending'} className="landing-button-primary mt-3 w-full sm:mt-4">
                  {contactStatus === 'sending' ? 'Sending...' : 'Send inquiry'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-2 text-center text-xs" aria-live="polite">
                  {contactStatus === 'error' ? (
                    <p className="font-medium text-red-600">We could not send this right now. {contactError}</p>
                  ) : (
                    <p className="text-gray-500">Your inquiry will be sent directly to Pawnsposes.</p>
                  )}
                </div>
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
