'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const TESTIMONIALS = [
  {
    quote:
      'TruPlate transformed our office lunch culture entirely. The meals are consistently exceptional — fresh, balanced, and beautifully presented.',
    name: 'Priya Mehta',
    role: 'Head of People & Culture',
    company: 'Nexus Technologies',
    avatar: '/assets/people/person-2.webp',
  },
  {
    quote:
      'Our team is more energized and focused. TruPlate\u2019s wellness approach aligns perfectly with our values.',
    name: 'Rohan Verma',
    role: 'Operations Manager',
    company: 'Swiggy',
    avatar: '/assets/people/person-1.webp',
  },
  {
    quote:
      'From daily meals to corporate events, TruPlate\u2019s quality and service are simply unmatched.',
    name: 'Ananya Rao',
    role: 'Office Manager',
    company: 'Google India',
    avatar: '/assets/people/person-3.webp',
  },
] as const;

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const totalPages = 4; // visual pagination dots

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-8xl px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="text-center w-full"
          >
            <p className="eyebrow">Client Stories</p>
            <h2 className="font-display text-forest mt-5 text-[44px] md:text-[58px] leading-[1.0]">
              Trusted by Teams<br />
              <span className="italic-display">That Care</span>
            </h2>
            <div className="mt-4 flex justify-center">
              <span className="inline-flex items-center gap-2 text-[#6B8E76]">
                <span className="w-9 h-px bg-[#6B8E76]/50" />
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path d="M8 1c-2 3-5 3-7 3 2 0 5 0 7 3 2-3 5-3 7-3-2 0-5 0-7-3z" stroke="#6B8E76" strokeWidth="1.2" />
                </svg>
                <span className="w-9 h-px bg-[#6B8E76]/50" />
              </span>
            </div>
            <p className="mt-6 text-ink-soft text-[16px] max-w-xl mx-auto leading-[1.65]">
              Real experiences from teams who value wellness, quality nutrition, and meaningful impact.
            </p>
          </motion.div>
        </div>

        {/* Navigation buttons - positioned absolutely on the right */}
        <div className="hidden md:flex absolute top-[180px] right-12 items-center gap-3 z-10">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="w-12 h-12 rounded-full border border-forest/15 bg-cream-50 hover:bg-white flex items-center justify-center transition-colors"
            aria-label="Previous"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="w-12 h-12 rounded-full bg-forest hover:bg-forest-700 flex items-center justify-center transition-colors"
            aria-label="Next"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FBF6EC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-cream-50 rounded-2xl px-8 py-10 flex flex-col shadow-[0_2px_24px_rgba(15,61,46,0.04)] hover:shadow-[0_8px_36px_rgba(15,61,46,0.08)] transition-shadow"
            >
              <span className="font-display text-[#6B8E76] text-[64px] leading-none -mb-2">&ldquo;</span>
              <p className="text-ink-soft text-[16px] leading-[1.65] flex-1">{t.quote}</p>
              <span className="block w-10 h-px bg-forest/15 my-6" />
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-cream-100 shrink-0">
                  <Image src={t.avatar} alt={t.name} width={56} height={56} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-forest text-[19px] leading-tight">{t.name}</p>
                  <p className="text-ink-muted text-[13px] mt-0.5">{t.role}</p>
                  <p className="text-forest font-semibold text-[14px] mt-1">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* pagination dots */}
        <div className="mt-10 flex justify-center items-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2 rounded-full transition-all ${
                page === i ? 'w-6 bg-forest' : 'w-2 bg-forest/20 hover:bg-forest/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
