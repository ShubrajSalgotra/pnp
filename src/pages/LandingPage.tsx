import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowRight, Brain, Check, ChevronLeft, ChevronRight, GraduationCap, Pause, Play, Plus, Target } from 'lucide-react';
import { AchievementCard, PhotoJourney } from '../components/landing/PhotoJourney';
import { DemoRequestModal } from '../components/landing/DemoRequestModal';
import { LandingFooter } from '../components/landing/LandingFooter';
import { Reveal, TiltCard } from '../components/landing/Motion';
import { scrollToSection } from '../components/landing/scrollToSection';
import {
  ACHIEVEMENTS,
  FAQS,
  OFFERINGS,
  PRICING_PLANS,
  SITE_CONTACT,
  STEPS
} from '../components/landing/landingContent';
import '../components/landing/landing.css';
import '../components/landing/showcase.css';

const DEMO_HASH = '#book-demo';
const SLIDE_MS = 3800;
const offeringIcons = [GraduationCap, Brain, Target];

const sectionClass = 'mx-auto max-w-7xl px-5 sm:px-8';
const eyebrowClass = 'text-xs font-semibold uppercase tracking-[0.18em] text-gold-700 sm:text-sm';
const headingClass = 'mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-5xl';

/* Hero and story fill the screen: text on the left, photos or art on the right.
   The left padding lines the text up with the sections below on very wide screens. */
const splitClass = 'lg:grid lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]';
const textColumnClass = 'px-5 sm:px-8 lg:pl-[max(3rem,calc((100vw-90rem)/2))] lg:pr-4';
/* Sizes follow both screen width and height, so short laptops do not overflow. */
const bodyClass = 'max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 lg:text-[clamp(1.05rem,min(1.45vw,2.5vh),1.375rem)] lg:leading-relaxed';

/** "How it works" stays pinned on one screen; each screen of scrolling shows the next step. */
const useStoryStep = () => {
  const storyRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const update = () => {
      const story = storyRef.current;
      if (!story) return;
      const step = Math.round(-story.getBoundingClientRect().top / window.innerHeight);
      setActiveStep(Math.min(STEPS.length - 1, Math.max(0, step)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { storyRef, activeStep };
};

const LandingPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const { storyRef, activeStep } = useStoryStep();
  const heroSlotRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const storySlotRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState(0);
  const [playing, setPlaying] = useState(true);
  const showPhoto = (index: number) => setPhoto((index + ACHIEVEMENTS.length) % ACHIEVEMENTS.length);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPhoto((current) => (current + 1) % ACHIEVEMENTS.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [photo, playing]);

  const openDemo = useCallback(() => setIsDemoOpen(true), []);

  // The navbar (and any shared link) opens the form through /#book-demo.
  useEffect(() => {
    if (location.hash === DEMO_HASH) setIsDemoOpen(true);
  }, [location.hash, location.key]);

  const handleDemoOpenChange = (open: boolean) => {
    setIsDemoOpen(open);
    if (!open && location.hash === DEMO_HASH) {
      navigate({ pathname: '/', search: location.search }, { replace: true, preventScrollReset: true });
    }
  };

  return (
    <div className="landing-root landing-font min-h-screen text-gray-950">
      <section className={`flex flex-col lg:min-h-screen ${splitClass}`}>
        <div className="flex h-[58svh] flex-col pb-2 pt-20 lg:order-2 lg:h-screen lg:pb-6">
          <div ref={heroSlotRef} className="showcase-glow min-h-0 flex-1" />
          <div className="showcase-controls" role="group" aria-label="Student achievements slideshow">
            <button type="button" onClick={() => showPhoto(photo - 1)} aria-label="Previous student"><ChevronLeft /></button>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {ACHIEVEMENTS.map((item, index) => (
                <span key={item.src} className={`h-1.5 rounded-full transition-all duration-300 ${index === photo ? 'w-5 bg-primary-700' : 'w-1.5 bg-black/15'}`} />
              ))}
            </div>
            <button type="button" onClick={() => showPhoto(photo + 1)} aria-label="Next student"><ChevronRight /></button>
            <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
              {playing ? <Pause /> : <Play />}
            </button>
          </div>
        </div>
        <div className={`flex flex-col justify-center py-8 lg:order-1 lg:min-h-screen lg:pt-20 ${textColumnClass}`}>
          <p className={eyebrowClass}>Chess coaching · All age groups</p>
          <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[clamp(3rem,min(5.2vw,10vh),5.75rem)] lg:leading-[1.04]">
            Chess coaching built on <span className="text-primary-700">your own games </span> for kids & adults.
          </h1>
          <p className={`mt-5 lg:mt-6 ${bodyClass}`}>
            We study how you play, find what is holding you back, and coach you with a clear plan to fix it.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <button type="button" onClick={openDemo} className="landing-button-primary landing-button-large ">
              Book free demo
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/learn" className="landing-button-primary landing-button-large landing-button-gold-text">
              Start learning Free
            </Link>
          </div>
          <a
            href="#how-it-works"
            onClick={(event) => scrollToSection(event, 'how-it-works')}
            className="mt-8 hidden w-fit items-center gap-2 text-base font-semibold text-gray-500 transition hover:text-gray-900 lg:inline-flex"
          >
            See how it works
            <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" />
          </a>
        </div>
      </section>

      {/* Height = 1 screen + 3 step changes of one screen each + a short hold */}
      <section
        ref={storyRef}
        id="how-it-works"
        className="relative h-[440vh] supports-[height:100svh]:h-[440svh]"
      >
        <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden supports-[height:100svh]:h-[100svh]">
          <div className={`flex h-full flex-col pt-20 ${splitClass}`}>
            <div ref={storySlotRef} className="showcase-glow h-[40%] flex-shrink-0 lg:order-2 lg:h-full" />
            {/* All steps share one grid cell; only the active one is visible */}
            <div className={`grid min-h-0 flex-1 lg:order-1 lg:h-full ${textColumnClass}`}>
              {STEPS.map((step, index) => (
                <article
                  key={step.title}
                  className={`landing-panel flex flex-col justify-center ${
                    index === activeStep ? 'is-active' : index < activeStep ? 'is-past' : ''
                  }`}
                >
                  <p className={eyebrowClass}>How it works · Step {index + 1} of {STEPS.length}</p>
                  <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[clamp(2.5rem,min(4.2vw,8vh),4.5rem)]">
                    {step.title}
                  </h2>
                  <p className={`mt-3 lg:mt-5 ${bodyClass}`}>{step.text}</p>
                  <ul className="mt-4 space-y-2.5 lg:mt-6 lg:space-y-3.5">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-gray-800 sm:text-base lg:text-lg">
                        <Check className="h-4 w-4 flex-shrink-0 text-primary-600 lg:h-5 lg:w-5" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {index === 0 && (
                    <button type="button" onClick={openDemo} className="landing-button-primary landing-button-large mt-5 w-fit lg:mt-8">
                      Book free demo
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-3 hidden justify-center gap-1.5 lg:flex" aria-hidden="true">
            {STEPS.map((step, index) => (
              <span
                key={step.title}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === activeStep ? 'w-6 bg-primary-700' : 'w-1.5 bg-black/15'}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="students" className="scroll-mt-4 pb-20 pt-24 sm:pb-24">
        <div className={sectionClass}>
          <p className={eyebrowClass}>Achievements</p>
          <h2 className={headingClass}>Students making their moves count.</h2>
          {/* Two rows that scroll sideways; the extra bottom space keeps card shadows visible */}
          <div ref={gridRef} className="photo-grid mt-6" tabIndex={0} aria-label="Student achievement photos">
            {ACHIEVEMENTS.map((item) => (
              <figure key={item.src}>
                <AchievementCard photo={item} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.07] bg-white py-20 sm:py-24">
        <div className={sectionClass}>
          <Reveal>
            <p className={eyebrowClass}>What we do</p>
            <h2 className={headingClass}>Coaching, analysis and practice in one place.</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {OFFERINGS.map((item, index) => {
              const Icon = offeringIcons[index];
              return (
                <Reveal key={item.title} delay={index * 90}>
                  <TiltCard className="h-full rounded-2xl border border-black/[0.08] bg-[#fafaf7] p-7">
                    <Icon className="h-6 w-6 text-primary-700" />
                    <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-base leading-7 text-gray-600">{item.text}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="plans" className="scroll-mt-10 border-t border-black/[0.07] bg-white py-20 sm:py-24">
        <div className={sectionClass}>
          <Reveal>
            <p className={eyebrowClass}>Plans</p>
            <h2 className={headingClass}>Choose the right training pace.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Start with free analysis, then move into deeper coaching and progress tracking when ready.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRICING_PLANS.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 90}>
                <TiltCard
                  className={`h-full rounded-2xl border p-7 ${plan.popular ? 'border-primary-700 bg-white ring-1 ring-primary-700' : 'border-black/[0.08] bg-[#fafaf7]'}`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    {plan.popular && (
                      <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-800">Popular</span>
                    )}
                  </div>
                  <p className="mt-4 text-4xl font-extrabold tracking-tight">{plan.price}</p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-base text-gray-700">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <Reveal className={sectionClass}>
          <div className="rounded-3xl bg-primary-900 px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Book your free demo.</h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-7 text-white/75">
              Bring a goal, a game or a question. We will suggest the next step.
            </p>
            <button type="button" onClick={openDemo} className="landing-button-secondary mt-8">
              Book free demo
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-5 text-sm text-white/60">
              or email{' '}
              <a href={`mailto:${SITE_CONTACT.email}`} className="font-semibold text-gold-200 hover:underline">
                {SITE_CONTACT.email}
              </a>
            </p>
          </div>
        </Reveal>
      </section>

      <section id="faq" className="scroll-mt-10 pb-20 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className={eyebrowClass}>FAQ</p>
            <h2 className={headingClass}>Questions, answered.</h2>
          </Reveal>
          <Reveal className="mt-10 border-t border-black/[0.08]">
            {FAQS.map((faq) => (
              <details key={faq.question} className="landing-faq border-b border-black/[0.08]">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-base font-semibold sm:text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-500">
                  {faq.question}
                  <Plus className="h-5 w-5 flex-shrink-0 text-primary-700 transition-transform duration-200" />
                </summary>
                <p className="pb-5 pr-9 text-base leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <PhotoJourney
        active={photo}
        onSelect={(index) => { setPhoto(index); setPlaying(false); }}
        heroRef={heroSlotRef}
        storyRef={storyRef}
        stageRef={stageRef}
        storySlotRef={storySlotRef}
        gridRef={gridRef}
      />
      <LandingFooter onBookDemo={openDemo} />
      <DemoRequestModal open={isDemoOpen} onOpenChange={handleDemoOpenChange} />
    </div>
  );
};

export default LandingPage;
