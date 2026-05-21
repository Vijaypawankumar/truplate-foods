'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function CTABanner() {
  return (
    <section className="relative py-12 lg:py-16 px-4 lg:px-8 bg-cream-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[1440px] mx-auto bg-forest rounded-[32px] overflow-hidden px-8 md:px-16 py-16 lg:py-20 text-center"
      >
        {/* decorative botanicals */}
        <Image
          src="/assets/decor/botanical-outline-left.svg"
          alt=""
          width={260}
          height={420}
          className="absolute -left-6 top-1/2 -translate-y-1/2 h-full w-auto opacity-[0.10] pointer-events-none"
          aria-hidden
        />
        <Image
          src="/assets/decor/botanical-outline-right.svg"
          alt=""
          width={260}
          height={420}
          className="absolute -right-6 top-1/2 -translate-y-1/2 h-full w-auto opacity-[0.10] pointer-events-none"
          aria-hidden
        />

        <div className="relative">
          <p className="text-gold uppercase tracking-[0.22em] text-[12px] font-semibold">Ready When You Are</p>
          <h2 className="font-display text-cream-50 mt-5 text-[38px] md:text-[54px] leading-[1.05] max-w-3xl mx-auto">
            Let’s Nourish Your Team, <span className="italic-display text-gold-light">Beautifully</span>
          </h2>
          <p className="mt-5 text-cream-50/80 text-[16px] md:text-[17px] max-w-xl mx-auto leading-[1.65]">
            Book a free consultation and discover how TruPlate can elevate your workplace wellness
            and culinary experiences.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-cream-50 text-forest rounded-full pl-7 pr-3 py-2.5 text-[15px] font-semibold hover:bg-white transition-colors group"
            >
              Book a Consultation
              <span className="w-9 h-9 rounded-full bg-forest/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a
              href="#meals"
              className="inline-flex items-center gap-2 border border-cream-50/30 text-cream-50 rounded-full px-7 py-3.5 text-[15px] font-medium hover:bg-cream-50/10 transition-colors"
            >
              Explore Our Meals
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
