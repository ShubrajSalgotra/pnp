# Sign-in Pages Redesign

## What changed
- Login and Register share `components/auth/AuthShell.tsx`: a dimmed full-screen chess image with a slow
  zoom, floating pieces and an animated form card. Animations stop under `prefers-reduced-motion`.
- Shared fields, alert, divider and Google button are in `components/auth/AuthControls.tsx`.
- Register uses a two-column form. The duplicate chess platform/username inputs in the Google area were
  removed; Google signup reads the chess account field in the main form (same state as before).
- Background: `public/auth-chess-bg.jpg`, rendered from our own three.js scene (no third-party image).
- Authentication and signup logic is unchanged.

## Theme
- Landing, login and register (and anything seen while logged out) are always light: `AppShell` calls
  `setForceLight` from `ThemeContext`. The saved preference is kept and applies to the signed-in pages.
- The theme switch was removed from the public `Navbar`; the dashboard menus and Profile still have it.

## Known gaps (existed before)
- `/forgot-password`, `/terms` and `/privacy` have no routes and redirect home.
- "Remember me" is not wired to anything.

## Update: plain layout
- The chess backdrop, floating pieces, side text and background image were removed. Login and Register are a
  centred form on white.

## Update: single Sign in / Sign up layout
- Tabs switch between `/login` and `/register`; Google button sits above the fields.
- Sign up asks for name, email, chess platform + ID, password and confirm password. Role is always `child`.
- Removed: role selector, terms checkbox, password checklist, "Remember me", "Forgot password" (none of the last two were wired).
- Navbar shows one **Login** button instead of "Sign in" / "Get Started".
- Demo form success message links to `/learn`.
