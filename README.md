# elev8 — Elevate Your Career

A modern marketing site for **elev8**, a platform to help professionals build their resume, collect accomplishments and reviews, and track their career growth.

Built with **Next.js (App Router)**, **TypeScript**, **Framer Motion**, and **Tailwind CSS**.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Assets:** Local assets in `public/` (e.g. `hero-illustration.png`)
- **Package Manager:** npm (see `package-lock.json`)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

The page auto-updates as you edit files in `src/app` and `src/components`.

---

## Project Structure

Key folders and files:

- `src/app/`
  - `layout.tsx` — root layout, metadata, global shell
  - `page.tsx` — main landing page
  - `globals.css` — global styles and Tailwind imports
- `src/components/landing/`
  - `TopNav.tsx` — animated top navigation with desktop + mobile menu
  - `Hero.tsx` — hero section with headline, LinkedIn CTA, and illustration
- `src/components/ui/`
  - `Hamburger.tsx` — reusable animated hamburger icon
- `src/hooks/`
  - `useDismiss.ts` — hook for Escape key, outside click, and scroll-lock behavior
- `src/constants/`
  - `navItems.ts` — navigation configuration
  - `motionVairants.ts` — shared Framer Motion variants
- `public/`
  - `hero-illustration.png` and other static assets

---

## Scripts

Common npm scripts:

- `npm run dev` — start the development server
- `npm run build` — create an optimized production build
- `npm run start` — start the production server (after `build`)
- `npm run lint` — run ESLint

See `package.json` for the full script list.

---

## Development Notes

- **Routing:** Uses the Next.js App Router (`src/app`), with `page.tsx` as the main entry.
- **Animations:** Framer Motion powers:
  - Staggered nav link animations
  - Hero text and CTA transitions
  - Mobile navigation open/close animations
- **Accessibility:**
  - Mobile menu supports Escape key to close.
  - Outside-click dismiss is handled by `useDismiss`.
  - Focus styles are preserved for interactive elements like buttons and links.

---

## Deployment

Deploy this app to [Vercel](https://vercel.com/):

1. Push this repository to GitHub.
2. Import the project into Vercel.
3. Vercel will detect Next.js and configure the build (`npm install && npm run build`) automatically.

---

## Future Improvements

Potential next steps:

- Hook up real **LinkedIn OAuth** for the “LOGIN WITH LINKEDIN” CTA.
- Add dedicated **User Agreement / Privacy / Cookie** pages and link them from the hero.
- Add more sections (features, testimonials, pricing) below the fold.
- Integrate analytics and basic A/B testing for the hero and CTA.

---

## License

This project is currently private and not licensed for public reuse unless stated otherwise.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
