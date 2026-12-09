# FitHappns — Private 1:1 Session Page

Front-end rebuild of `fithappns.com/ggl-demo` in the redesigned FitHappns design system
(Bricolage Grotesque, signature red `#BF2034`, charcoal `#17191C`, warm grey `#F5F3F2`).

## Routes
- `/ggl-demo` — the 1:1 session landing page (`/` redirects here)
- `/ggl-demo/booked` — booking confirmation

## Stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live
- Copy: `src/content/demo.ts` (page), `src/content/proof.ts` (transformations), `src/content/site.ts` (coach facts), `src/content/bonuses.ts` (12 bonuses)
- Booking: `src/components/booking/BookingDialog.tsx` + `src/lib/booking.ts`
- Design tokens: `src/app/globals.css`

## Front-end only
The two-step booking (details → date & time) validates and shows every state, but **sends and stores nothing**.
Time slots are samples (`sampleSlots` in `src/lib/booking.ts`). Before launch, load real availability
and replace `submitBooking` with the booking backend. Analytics events never include form values.
Set `NEXT_PUBLIC_GTM_ID` to enable Google Tag Manager.
