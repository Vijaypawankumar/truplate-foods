'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const CARDS = [
  {
    icon: 'leaf',
    title: 'Fresh Ingredients',
    body: 'Locally sourced, seasonal produce ensuring maximum freshness and flavor.',
  },
  {
    icon: 'scale',
    title: 'Balanced Nutrition',
    body: 'Macronutrient-optimized meals crafted alongside expert nutritionists.',
  },
  {
    icon: 'shield',
    title: 'Hygienic Preparation',
    body: 'Rigorous safety standards and pristine culinary environments.',
  },
  {
    icon: 'calendar',
    title: 'Thoughtful Planning',
    body: 'Intentional menus designed to sustain energy and support well-being.',
  },
] as const;

export default function NutritionPromise() {
  return (
    <section id="nutrition" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Decorative botanicals in corners */}
      <Image
        src="/assets/ingredients/large-leaf-1.png"
        alt=""
        width={180}
        height={180}
        className="absolute top-12 left-0 w-32 lg:w-44 -rotate-12 opacity-90 pointer-events-none select-none"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/small-leaf-1.png"
        alt=""
        width={90}
        height={90}
        className="absolute top-32 left-44 w-16 lg:w-20 rotate-45 opacity-80 pointer-events-none select-none hidden lg:block"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/tomato-slice.png"
        alt=""
        width={120}
        height={120}
        className="absolute top-20 right-4 w-24 lg:w-28 opacity-95 pointer-events-none select-none"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/large-leaf-2.png"
        alt=""
        width={130}
        height={130}
        className="absolute top-8 right-32 w-20 lg:w-28 -rotate-12 opacity-85 pointer-events-none select-none hidden md:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="eyebrow">Our Nutrition Promise</p>
          <h2 className="font-display text-forest mt-5 text-[44px] md:text-[58px] leading-[1.05]">
            Built Around Nutritional <span className="italic-display">Integrity.</span>
          </h2>
          <div className="mt-4 flex justify-center">
            <LeafDivider />
          </div>
          <p className="mt-6 text-ink-soft text-[16px] md:text-[17px] max-w-2xl mx-auto leading-[1.65]">
            Every meal is crafted with intention — using the finest ingredients, expert nutrition,
            and culinary precision to help you feel and perform your best.
          </p>
        </motion.div>

        <div className="mt-16 relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-cream-50 rounded-2xl px-6 py-10 lg:py-12 flex flex-col items-center text-center shadow-[0_2px_24px_rgba(15,61,46,0.04)] hover:shadow-[0_8px_36px_rgba(15,61,46,0.08)] transition-shadow"
            >
              <div className="w-20 h-20 rounded-full bg-forest/6 flex items-center justify-center mb-7 group-hover:bg-forest/10 transition-colors">
                <CardIcon name={card.icon} />
              </div>
              <h3 className="font-display text-forest text-[26px] leading-tight mb-3">
                {card.title}
              </h3>
              <span className="block w-8 h-px bg-forest/30 mb-4" />
              <p className="text-ink-soft text-[14.5px] leading-[1.6] max-w-[200px]">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom-corner botanicals */}
      <Image
        src="/assets/ingredients/tomato-slice.png"
        alt=""
        width={110}
        height={110}
        className="absolute bottom-16 left-12 w-20 lg:w-24 opacity-90 pointer-events-none select-none hidden md:block"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/avocado-half.png"
        alt=""
        width={150}
        height={150}
        className="absolute bottom-8 right-0 w-28 lg:w-36 opacity-95 pointer-events-none select-none"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/rosemary.png"
        alt=""
        width={140}
        height={140}
        className="absolute bottom-24 right-44 w-24 lg:w-32 opacity-80 pointer-events-none select-none hidden lg:block"
        aria-hidden
      />
    </section>
  );
}

function LeafDivider() {
  return (
    <span className="divider-leaf">
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
        <path d="M8 1c-2 3-5 3-7 3 2 0 5 0 7 3 2-3 5-3 7-3-2 0-5 0-7-3z" stroke="#6B8E76" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

function CardIcon({ name }: { name: 'leaf' | 'scale' | 'shield' | 'calendar' }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#0F3D2E',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'leaf':
      return (
        <svg {...common}>
          <path d="M11 20A7 7 0 0 1 4 13c0-4 4-9 7-11 3 2 7 7 7 11a7 7 0 0 1-7 7zM11 9v11" />
        </svg>
      );
    case 'scale':
      return (
        <svg {...common}>
          <path d="M12 3v18M3 8l4-3 4 3M21 14l-4-3-4 3M3 8c0 2 2 4 4 4s4-2 4-4M21 14c0 2-2 4-4 4s-4-2-4-4M5 21h14" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 2L4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      );
  }
}
