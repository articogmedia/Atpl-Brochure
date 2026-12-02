# ATPL Online Brochure (Next.js flipbook)

Run it
1. npm install
2. npm run dev  ->  http://localhost:3000
3. Production check: npm run build && npm start

Where things are
- lib/content.ts        all text, contact details and image paths (lines marked VERIFY need ATPL's confirmation)
- components/Pages.tsx  the 8 brochure pages (cover, 2 photo pages, about, services, products, why us, back cover)
- components/Brochure.tsx  page-flip engine, sizing, buttons, keyboard, page menu
- app/globals.css       design tokens (colours at the top) and page styling
- public/images         replace the 4 pictures with real ATPL photos, SAME file names

Notes
- Pages are sized in cqw units, so text scales with the page on any screen.
- Desktop shows two-page spreads; below 820px wide it switches to single swipeable pages.
- To add a page: add a <Page> to the array in Pages.tsx and keep the total number of pages EVEN
  (cover + inner pages + back cover), so spreads pair up correctly.
- Deploy: push to GitHub, import the repo in Vercel.
