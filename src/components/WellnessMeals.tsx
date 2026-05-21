'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Meal = {
  img: string;
  icon: 'dumbbell' | 'leaf' | 'sun' | 'crown';
  tagline: string;
  style: string;
  name: string;
  type: string;
  body: string;
  dark?: boolean;
};

const MEALS: Meal[] = [
  {
    img: '/assets/meals/meal-1.webp',
    icon: 'dumbbell',
    tagline: 'Nutrient-Dense & Balanced.',
    style: 'Wholesome',
    name: 'Balanced Bowls',
    type: 'Grain Bowl',
    body: 'Nutrient-dense grains, fresh greens, and optimal macros.',
  },
  {
    img: '/assets/meals/meal-2.webp',
    icon: 'leaf',
    tagline: 'Lean, Strong, Satisfying.',
    style: 'High-Protein',
    name: 'High Protein Meals',
    type: 'Power Plate',
    body: 'Lean proteins paired with fibrous, roasted vegetables.',
    dark: true,
  },
  {
    img: '/assets/meals/meal-3.webp',
    icon: 'leaf',
    tagline: 'Light, Fresh, Focused.',
    style: 'Garden-Fresh',
    name: 'Wellness Lunches',
    type: 'Gourmet Salad',
    body: 'Gourmet salads and light dressings for sustained focus.',
  },
  {
    img: '/assets/meals/meal-4.webp',
    icon: 'sun',
    tagline: 'Energize Your Morning.',
    style: 'Functional',
    name: 'Functional Breakfasts',
    type: 'Morning Fuel',
    body: 'Energizing starts designed for modern professionals.',
    dark: true,
  },
  {
    img: '/assets/meals/meal-5.webp',
    icon: 'crown',
    tagline: 'Refined & Elevated.',
    style: 'Premium',
    name: 'Executive Meal Plans',
    type: 'Chef Curated',
    body: 'Premium ingredients and elevated plating for discerning palates.',
  },
];

// How many cards per page at each breakpoint.
function usePerPage() {
  const [per, setPer] = useState(4);
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w < 640) setPer(1);
      else if (w < 900) setPer(2);
      else if (w < 1200) setPer(3);
      else setPer(4);
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);
  return per;
}

export default function WellnessMeals() {
  const perPage = usePerPage();
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(MEALS.length / perPage));

  // Clamp page when perPage changes.
  useEffect(() => {
    setPage((p) => Math.min(p, pageCount - 1));
  }, [pageCount]);

  const go = (dir: 'prev' | 'next') => {
    setPage((p) => {
      if (dir === 'next') return (p + 1) % pageCount;
      return (p - 1 + pageCount) % pageCount;
    });
  };

  return (
    <section id="meals" className="relative py-20 lg:py-24 overflow-hidden bg-cream-100/40">
      {/* corner botanicals */}
      <Image
        src="/assets/ingredients/large-leaf-1.png"
        alt=""
        width={120}
        height={120}
        className="absolute top-10 left-0 w-20 lg:w-24 -rotate-12 opacity-90 pointer-events-none select-none"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/small-leaf-2.png"
        alt=""
        width={80}
        height={80}
        className="absolute top-1/4 right-2 w-16 opacity-80 pointer-events-none select-none hidden md:block"
        aria-hidden
      />

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8 lg:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            <p className="eyebrow">Our Signature Meals</p>
            <h2 className="font-display text-forest mt-5 text-[40px] md:text-[52px] leading-[1.02]">
              Explore Our <span className="italic-display">Wellness</span> Meals
            </h2>
            <span className="block w-16 h-px bg-forest/35 mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex-1 flex items-end justify-between gap-6"
          >
            <p className="text-ink-soft text-[16px] max-w-sm leading-[1.6]">
              Nutrition-first meals crafted to fuel your body, mind, and ambitions.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => go('prev')}
                className="w-12 h-12 rounded-full border border-forest/15 bg-cream-50 hover:bg-white flex items-center justify-center transition-colors"
                aria-label="Previous"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={() => go('next')}
                className="w-12 h-12 rounded-full bg-forest hover:bg-forest-700 flex items-center justify-center transition-colors"
                aria-label="Next"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FBF6EC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Paginated track */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${page * 100}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {Array.from({ length: pageCount }).map((_, pIdx) => (
              <div
                key={pIdx}
                className="shrink-0 w-full grid gap-6"
                style={{ gridTemplateColumns: `repeat(${perPage}, minmax(0, 1fr))` }}
              >
                {MEALS.slice(pIdx * perPage, pIdx * perPage + perPage).map((meal) => (
                  <MealCard key={meal.name} meal={meal} />
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* pagination dots */}
        <div className="mt-10 flex justify-center items-center gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2 rounded-full transition-all ${
                page === i ? 'w-6 bg-forest' : 'w-2 bg-forest/20 hover:bg-forest/40'
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* Label / tag style card inspired by the reference design, in brand colors. */
function MealCard({ meal }: { meal: Meal }) {
  const dark = meal.dark;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group rounded-[26px] p-3.5 flex flex-col h-full transition-shadow hover:shadow-[0_18px_50px_rgba(15,61,46,0.16)] ${
        dark ? 'bg-forest text-cream-50' : 'bg-cream-50 text-ink'
      }`}
    >
      {/* Image panel with inset rounded corners */}
      <div className="relative rounded-[18px] overflow-hidden aspect-[4/5]">
        <Image
          src={meal.img}
          alt={meal.name}
          fill
          className="object-cover group-hover:scale-[1.06] transition-transform duration-[800ms]"
          sizes="(max-width:640px) 90vw, (max-width:1200px) 33vw, 24vw"
        />
        {/* script brand mark overlay */}
        <span
          className="absolute top-3 left-4 text-cream-50 text-[22px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
          style={{ fontFamily: 'var(--font-display), serif', fontStyle: 'italic', fontWeight: 600 }}
        >
          TruPlate
        </span>
        {/* category icon chip */}
        <div className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-cream-50 flex items-center justify-center shadow-md">
          <MealIcon name={meal.icon} />
        </div>
      </div>

      {/* Tagline */}
      <h3
        className={`mt-5 px-1 text-[19px] font-bold uppercase leading-[1.15] tracking-[-0.01em] ${
          dark ? 'text-cream-50' : 'text-forest'
        }`}
      >
        {meal.tagline}
      </h3>

      {/* Meta rows */}
      <div className="mt-4 px-1 space-y-2.5 flex-1">
        <MetaRow label="Style" value={meal.style} dark={dark} />
        <MetaRow label="Name" value={meal.name} dark={dark} />
        <MetaRow label="Type" value={meal.type} dark={dark} />
      </div>

      {/* Barcode + explore */}
      <div className="mt-4 px-1 flex items-end justify-between gap-3">
        <Barcode dark={dark} />
        <button
          className={`inline-flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap transition-all hover:gap-2.5 ${
            dark ? 'text-gold-light' : 'text-accent'
          }`}
        >
          Explore
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </motion.article>
  );
}

function MetaRow({ label, value, dark }: { label: string; value: string; dark?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <span
        className={`text-[10px] font-semibold uppercase tracking-[0.14em] shrink-0 ${
          dark ? 'text-cream-50/55' : 'text-ink-muted'
        }`}
      >
        {label}
      </span>
      <span className={`text-[15px] font-semibold leading-tight ${dark ? 'text-cream-50' : 'text-forest'}`}>
        {value}
      </span>
    </div>
  );
}

function Barcode({ dark }: { dark?: boolean }) {
  // Deterministic bar pattern so SSR and client match.
  const widths = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2];
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-end gap-[2px] h-7">
        {widths.map((w, i) => (
          <span
            key={i}
            style={{ width: `${w}px` }}
            className={`h-full ${dark ? 'bg-cream-50/80' : 'bg-ink/80'}`}
          />
        ))}
      </div>
      <span className={`text-[9px] tracking-[0.2em] ${dark ? 'text-cream-50/50' : 'text-ink-muted'}`}>
        TRUPLATE · 2024
      </span>
    </div>
  );
}

function MealIcon({ name }: { name: 'dumbbell' | 'leaf' | 'sun' | 'crown' }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#0F3D2E',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'dumbbell':
      return (
        <svg {...common}>
          <path d="M3 10v4M7 7v10M17 7v10M21 10v4M7 12h10" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...common}>
          <path d="M11 20A7 7 0 0 1 4 13c0-4 4-9 7-11 3 2 7 7 7 11a7 7 0 0 1-7 7zM11 9v11" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...common}>
          <path d="M3 7l4 5 5-7 5 7 4-5v11H3V7z" />
        </svg>
      );
  }
}
