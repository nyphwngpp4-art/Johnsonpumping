# Johnson Pumping, Inc. — Demo Site

Pre-sale spec build by Agavi AI for Johnson Pumping, Inc. of Lubbock, TX —
a single-page, trust-first service site for a family company pumping septic
tanks and grease traps since 1970.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Self-hosted fonts via `@fontsource` (Libre Franklin + Alfa Slab One)

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

`dist/` is a static build ready for Cloudflare Pages (build command
`npm run build`, output directory `dist`).

## Notes

- All business facts (address, phone, hours, ratings, services) live in
  `src/business.ts` — one place to correct or extend.
- Photo slots are labeled placeholder blocks awaiting real photos.
- The "Never miss a pump-out" reminder form is stubbed; see the TODO in
  `src/components/ReminderSignup.tsx` for where the production automation
  webhook plugs in.
