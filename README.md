# Auralis

A modern editorial landing page built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Motion**.

Auralis pairs crisp geometric sans typography (**Plus Jakarta Sans**) with italic serif accents (**Cormorant Garamond**), atmospheric photography, frosted glass surfaces, and tactile micro-interactions.

<img width="2608" height="1496" alt="Macbook-Air-localhost (6)" src="https://github.com/user-attachments/assets/ae89c888-6066-4ed2-b7a4-57b6cbe44f1e" />

## Features

- **Full-Bleed Twilight Hero**: Fixed 3-zone top navigation bar transitioning to frosted glass on scroll, responsive mobile menu drawer, mixed sans/serif headline, and smooth section navigation.
- **Interactive Fanned Workflow Deck**: 5-card arc (`Act with confidence`, `Reason & explain`, `Gather context`, `Understand patterns`, `Recommend actions`) with click-to-center spring physics and prev/next controls.
- **Clarity Bento Showcase**: Misty valley showcase pairing a live SVG signal-clarity curve with an **Adaptive reasoning** slider that scrubs depth (`Quick scan` through `Peak analysis`).
- **Intelligence & Expertise Triptych**: Three editorial cards blending optical refraction light art and high-contrast photography into crisp white copy surfaces.
- **Glassmorphic Pricing**: Translucent Standard and Pro plan cards over rolling hills with a **Monthly / Annual (−17%)** segmented billing toggle.
- **Dark Botanical Footer**: Deep forest-green footer with delicate meadow line-art illustration, validated underline newsletter subscription, structured navigation/company/support/social columns, and expandable legal notices.
- **Validated Sign-Up Modal**: Plan-aware workspace reservation modal triggered from the header, hero, pricing cards, conversion banner, and footer links.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, standalone output)
- [React 19](https://react.dev/) & TypeScript 5
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) (`motion/react`)
- [Lucide React](https://lucide.dev/) icons

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 theme & slider styling
│   ├── layout.tsx           # Root HTML layout, fonts & SEO metadata
│   └── page.tsx             # Home page Server Component entry
├── components/
│   ├── AuralisLanding.tsx   # Client shell & shared modal state
│   ├── NavbarHero.tsx       # Header navigation & twilight hero
│   ├── WorkflowDeck.tsx     # Interactive fanned 5-card showcase
│   ├── ClarityBento.tsx     # Live curve & adaptive reasoning slider
│   ├── ApproachSection.tsx  # Intelligence & expertise triptych
│   ├── PricingSection.tsx   # Glassmorphic pricing & dark CTA banner
│   ├── Footer.tsx           # Dark botanical footer & newsletter form
│   └── SignupModal.tsx      # Validated plan sign-up dialog
├── hooks/
│   └── use-mobile.ts        # Viewport media query hook
├── lib/
│   └── utils.ts             # Class name merge helpers
├── public/
│   └── images/              # Generated editorial visual assets
├── .vscode/
│   └── launch.json          # VS Code debugging configurations
├── .env.example             # Example environment variable template
├── next.config.ts           # Next.js configuration
└── package.json             # Scripts and dependencies
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables** (optional for static landing page):

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server on port `3000` |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the repository |
| `npm run clean` | Clears cached Next.js build output |

## Debugging in VS Code

A `.vscode/launch.json` file is included with three launch configurations:

- **Next.js: debug server-side** — Runs `next dev` inside the VS Code Node debugger.
- **Next.js: debug client-side** — Launches Chrome attached to `http://localhost:3000`.
- **Next.js: debug full stack** — Starts the Next.js dev server and automatically attaches Chrome once ready.

Press `F5` in VS Code and choose a configuration from the Run and Debug panel.
