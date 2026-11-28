# MaxFit Gym (AC): demo website

A one-page site for MaxFit Gym (Sha-72/2, GM Plaza, 1st floor, Tetultola Road, Uttor Badda, Dhaka), built with Next.js 15, Tailwind CSS 4, Motion and Lenis. Frontend only: no backend, no database. Contact actions open WhatsApp, the phone dialer or Google Maps.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel)

Import this repository on vercel.com and press Deploy. No settings or environment variables to change.

## Edit content

- Business details, plans, services and gallery: `src/content/gym.ts`
- Photos and logo: `public/gym/` (from the gym's Facebook page)

## Sections

Preloader → pinned hero (headline, a stack of real gym photo cards, giant chapter word, chapter pill bar) → highlight cards → marquee → about → programs accordion → fully AC section with a scroll-driven thermostat → membership plans → marquee → the floor → lime call-to-action band → join form (WhatsApp) → sideways-sliding columns (programs, numbers, visit, map) → member results → FAQ → footer.
