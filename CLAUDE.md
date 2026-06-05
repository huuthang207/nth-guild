# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Install dependencies: `npm install`
- Run local development server: `npm run dev`
  - To choose a port: `npm run dev -- --port 3000`
- Build production app: `npm run build`
- Start production server after building: `npm run start`
  - To choose a port: `npm run start -- --port 3000`
- Lint: `npm run lint`

There is no test runner configured in `package.json`, so there is currently no project command for running all tests or a single test.

## Architecture

This is a static Next.js App Router landing page for NTH Guild, a Discord bot service for managing Nghịch Thủy Hàn guild members.

The page entrypoint is `src/app/page.tsx`. It composes the major landing sections in order:

- `Header`
- `HeroSection`
- `FeaturesSection`
- `WorkflowSection`
- `CTASection`
- `Footer`

`Header` and `Footer` are rendered outside `<main>` for document landmark semantics. The main content sections are rendered inside `<main>`.

Landing copy and link data are centralized in `src/lib/landing-content.ts`. CTA URLs are intentionally placeholder `#` values for the MVP; do not add Discord OAuth, backend routes, Discord SDKs, databases, or real invite URLs unless explicitly requested.

Shared UI primitives live under `src/components/ui/` and shared landing layout helpers live under `src/components/landing/`. `ButtonLink` provides the CTA/link styling and requires an `href`. `SectionShell` provides the common max-width container and responsive horizontal padding; pass `as="div"` when it should not create a sectioning landmark.

Global styling is in `src/app/globals.css`. It defines the dark gaming palette, body background gradients, focus-visible outline, and reduced-motion behavior. Fonts are loaded in `src/app/layout.tsx` with `next/font/google` using Chakra Petch for body text and Russo One for headings.

The visual direction is documented in `docs/superpowers/specs/2026-06-05-nth-guild-landing-page-design.md`: Vibrant & Block-based, Minimal & Direct, mobile-first, with visible focus states, 44px touch targets, no horizontal scroll, and CTA text `Thêm Bot Vào Server` / `Đăng Nhập`.
