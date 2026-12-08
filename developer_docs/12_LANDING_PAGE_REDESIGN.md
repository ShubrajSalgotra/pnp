# Landing Page Redesign

## What changed
- Minimal layout: hero + 4-step "how it works" story, offerings, achievements, plans, demo banner, FAQ, footer.
- One 3D chess board (three.js, lazy-loaded) stays on screen from the hero through "how it works",
  turning as the page scrolls.
- "How it works" is pinned to one screen; scrolling swaps the text and plays the moves.
- The popup has a student photo on the side (desktop) and a compact form.
- The inquiry form moved into a "Book free demo" popup. Endpoint (FormSubmit to `Pawnsposes@gmail.com`),
  payload, validation and defaults are unchanged.
- `/#book-demo` opens the popup; the navbar "Book Free Demo" button uses it.
- Manrope font, used on the landing page and its navbar only.

## Files (`src/components/landing/`)
- `landingContent.ts`: all copy, FAQ, plans, achievements and footer contact details.
- `createChessScene.ts`: board, pieces, move timeline and camera poses.
- `ChessScene.tsx`: lazy loader with a flat-board fallback when WebGL is unavailable.
- `DemoRequestModal.tsx`, `LandingFooter.tsx`, `Motion.tsx`, `scrollToSection.ts`, `landing.css`.

## Layout and motion
- Hero and story use the full screen width (text 44%, board 56%) with a type scale tied to width and height.
- The camera computes its distance so the board fills its container at any aspect ratio, and moves along a
  spline between step poses. Each story step takes one screen height of scrolling, and the board makes one
  full turn between the first and last step. Scroll-driven motion stays eased under reduced motion.

## Decisions
- Step captions in `landingContent.ts` must stay in sync with `MOVES` in `createChessScene.ts`.
- The scene redraws only when something changes (continuous only for the hero sway) and pauses off screen.
- `prefers-reduced-motion` disables sway, reveals, tilt and the marquee animation.
- `three` and `@types/three` are pinned to 0.160 (the project is on TypeScript 4.9).

## Verification
Type check and production build pass. Headless Chrome/Edge at 1440px and 375px: no horizontal overflow,
no console errors, popup opens/closes, `/#book-demo` works. The FormSubmit request was intercepted, so
real email delivery was not exercised.

## Pending
- Final footer details from the client.

## Update: photo showcase replaces the 3D board
- Hero shows student photos (`PhotoShowcase.tsx`, data from `ACHIEVEMENTS`); "how it works" shows
  illustrations (`StepArt.tsx`). Styles are in `showcase.css`.
- `ChessScene.tsx` and `createChessScene.ts` are no longer imported; they are kept in case the board returns.
  The board notes above describe that unused code.

## Update: photos travel with the scroll
- `PhotoJourney.tsx` moves the same cards from the hero, through "how it works", into the achievements grid
  (now directly after the story). It replaced `PhotoShowcase.tsx` and `StepArt.tsx`, and the marquee.

## Update: 15 achievement photos
- Photos live in `public/achievements/new/`; add one line per photo to `ACHIEVEMENTS` in `landingContent.ts`.
- The achievements grid is two rows that scroll sideways. It drifts on its own, pauses for 3 s on interaction, and stays still with reduced motion.

## Booking assistant (Dec 2026)
- `components/chat/` replaces the floating WhatsApp button. Scripted bot, shown only when signed out.
- Answers only "first 30-minute demo class is free" and how to reach a coach.
- "Confirm on WhatsApp" opens WhatsApp with the details and also emails them to Pawnsposes@gmail.com via FormSubmit.
