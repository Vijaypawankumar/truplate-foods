'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const FAQS = [
  {
    q: 'How quickly can you start serving our office?',
    a: 'Most corporate programs go live within 7–10 business days of our initial consultation. For larger rollouts or custom menus, we’ll agree on a timeline that ensures quality from day one.',
  },
  {
    q: 'Can you accommodate dietary restrictions and allergies?',
    a: 'Absolutely. Every menu is built with our nutritionists and can flex for vegetarian, vegan, gluten-free, nut-free, and other needs. Each meal is clearly labelled with ingredients and macros.',
  },
  {
    q: 'What areas do you currently serve?',
    a: 'We operate across Bangalore, Mumbai, Delhi, Hyderabad, and Pune, with new cities added regularly. Reach out and we’ll confirm coverage for your exact location.',
  },
  {
    q: 'Is there a minimum order size for corporate plans?',
    a: 'Daily office meal plans typically start at 25 meals per day, but we tailor smaller pilots for growing teams and one-off catering for events of any size.',
  },
  {
    q: 'How do you ensure food safety and freshness?',
    a: 'We follow rigorous HACCP-aligned safety standards, source locally and seasonally, and prepare meals in pristine, audited kitchens with a cold-chain delivery process.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-28 overflow-hidden bg-cream-100/40">
      <div className="mx-auto max-w-[980px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <p className="eyebrow">Questions, Answered</p>
          <h2 className="font-display text-forest mt-5 text-[40px] md:text-[52px] leading-[1.04]">
            Frequently Asked <span className="italic-display">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'bg-cream-50 border-forest/15' : 'bg-cream-50/60 border-forest/8'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 text-left px-6 py-5"
                  aria-expanded={isOpen}
                >
                  <span className="text-forest font-semibold text-[16.5px] leading-snug">{item.q}</span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isOpen ? 'bg-forest text-cream-50 rotate-45' : 'bg-forest/8 text-forest'
                    }`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 -mt-1 text-ink-soft text-[15px] leading-[1.7]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
