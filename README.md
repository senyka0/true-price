# True Price Website

Marketing website for the True Price restaurant network, built with Next.js and TypeScript.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Features

- Multi-language UI: Ukrainian, English, Polish
- City-aware content (Kyiv, Kharkiv, Wroclaw)
- Dynamic restaurant pages by city and slug
- Pricing section with city-specific entrance fees
- Franchise lead form

## Project Structure

- `app/` - routes and page entry points
- `components/` - reusable UI and section components
- `lib/` - data, translations, and SEO helpers
- `public/` - static assets

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Start the development server:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev` - run development server
- `pnpm build` - build production bundle
- `pnpm start` - run production server
- `pnpm lint` - run lint checks
