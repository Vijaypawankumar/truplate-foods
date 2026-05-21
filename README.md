# TruPlate Foods — Wellness Website

A pixel-faithful, fully responsive Next.js landing page for a premium
wellness-meal & corporate-catering business.

## Run

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Build

```bash
npm run build && npm start
```

## What's on the page (top → bottom)

1. **Hero** — bold serif headline (first line bold, rest italic), with the
   floating bowl PNG and ingredients orbiting it on a tilted ellipse.
2. **Nutrition Promise** — four-card "Nutritional Integrity" grid.
3. **Wellness Meals** — paginated carousel of label/tag-style meal cards
   (script brand mark, bold tagline, STYLE/NAME/TYPE rows, barcode). Shows only
   as many cards as fit (4 / 3 / 2 / 1 by screen width); the rest move to the
   next page via the arrows or dots.
4. **How It Works** — 4-step process (Consultation → Menu Design → Delivery →
   Wellness Tracking) with a connecting line.
5. **Corporate** — wellness solutions for workplaces + floating stats card.
6. **Partners** — animated logo marquee ("Trusted by 150+ companies").
7. **Testimonials** — client story cards.
8. **FAQ** — animated accordion.
9. **CTA Banner** — "Let's Nourish Your Team" call-to-action.
10. **Contact** — dark info panel + inquiry form.
11. **Footer** — links, socials, legal.

## Key details

- **Hero headline** uses fluid `clamp()` sizing so it scales smoothly across
  every screen size (no jumpy breakpoints), with the first line in a bold
  Cormorant Garamond and the rest in elegant italic.
- **The bowl** is a transparent PNG that floats and follows the cursor; the
  ingredients trace a genuine tilted ellipse, growing in front of the bowl and
  shrinking behind it, with soft shadows throughout. (See `HeroBowl.tsx`.)
- **Meal cards** follow the uploaded label/tag design, recolored to the brand
  palette, with alternating light (cream) and dark (forest) cards.
- **Smooth scroll** via Lenis, with anchor-link handling so every nav/footer
  link glides to its section, and a ResizeObserver that recalculates the
  scroll height after images and fonts load (no short-scroll / cut-off).
- **Navbar** highlights the active section as you scroll (IntersectionObserver).

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis.

## Structure

```
src/app/                 layout, page, globals.css
src/components/
  Navbar, Hero, HeroBowl, NutritionPromise, WellnessMeals,
  HowItWorks, Corporate, Partners, Testimonials, FAQ,
  CTABanner, Contact, Footer, SmoothScroll
public/assets/           images, ingredients (transparent PNGs), decor, logos
```
