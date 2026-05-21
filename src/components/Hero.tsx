'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// CSS-based bowl scene — client-only because it uses refs + RAF.
const HeroBowl = dynamic(() => import('./HeroBowl'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-forest/15 border-t-forest animate-spin" />
    </div>
  ),
});

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full pt-24 pb-8 lg:pt-24 lg:pb-10 overflow-hidden bg-cream-50"
    >
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Hero top area: text + bowl */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-0 items-center min-h-[560px] lg:min-h-[600px]">
          {/* Left column — text */}
          <div className="lg:col-span-5 xl:col-span-5 relative z-20 lg:pr-0">
            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="eyebrow">
              Real Food. Real Impact.
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="font-display text-forest mt-5 leading-[0.98] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(46px, 5.6vw, 88px)' }}
            >
              <span className="block display-bold">Real Food.</span>
              <span className="block italic-display">Designed for</span>
              <span className="block italic-display">Wellness.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-7 text-[17px] leading-[1.65] text-ink-soft max-w-[440px]"
            >
              Nutrition-focused meals and curated culinary experiences for modern workplaces,
              executives, and events.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#meals"
                className="inline-flex items-center gap-3 bg-forest text-cream-50 rounded-full pl-7 pr-2.5 py-2 text-[15px] font-medium hover:bg-forest-700 transition-colors group"
              >
                <span className="py-1.5">Explore Experiences</span>
                <span className="w-9 h-9 rounded-full bg-cream-50/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>

              <button className="inline-flex items-center gap-3 bg-transparent border border-forest/25 text-forest rounded-full pl-2.5 pr-7 py-2 text-[15px] font-medium hover:bg-forest/5 transition-colors">
                <span className="w-9 h-9 rounded-full bg-forest/8 flex items-center justify-center">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Watch Our Story
              </button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="w-10 h-10 rounded-full ring-2 ring-cream-50 overflow-hidden bg-cream-100"
                  >
                    <Image
                      src={`/assets/people/person-${n}.webp`}
                      alt="Customer"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[14px] leading-[1.45] text-ink-soft max-w-[220px]">
                Trusted by 150+ companies<br />to nourish their teams every day.
              </p>
            </motion.div>
          </div>

          {/* Right column — bowl + orbit */}
          <div className="lg:col-span-7 xl:col-span-7 relative lg:-ml-10 xl:-ml-12">
            <div className="relative w-full h-[420px] sm:h-[480px] md:h-[520px] lg:h-[580px] xl:h-[620px]">
              <HeroBowl />

              {/* Watch Our Story circular badge */}
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="hidden md:flex absolute right-0 lg:right-2 top-1/2 -translate-y-1/2 items-center justify-center group z-30"
                aria-label="Watch our story"
              >
                <div className="relative w-[124px] h-[124px]">
                  <svg viewBox="0 0 124 124" className="w-full h-full animate-[spin_20s_linear_infinite]">
                    <defs>
                      <path id="circle-text" d="M 62,62 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />
                    </defs>
                    <text
                      fill="#0F3D2E"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '10px',
                        letterSpacing: '0.32em',
                        fontWeight: 600,
                      }}
                    >
                      <textPath href="#circle-text">
                        WATCH OUR STORY • NUTRITION IS OUR PASSION •
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-forest flex items-center justify-center group-hover:scale-105 transition-transform">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FBF6EC">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </motion.button>

              {/* Fresh Ingredients pill */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="absolute bottom-2 right-2 md:right-6 bg-cream-50/85 backdrop-blur-md border border-forest/8 rounded-full pl-3 pr-7 py-3 flex items-center gap-4 shadow-[0_8px_30px_rgba(15,61,46,0.06)] z-30"
              >
                <span className="w-11 h-11 rounded-full bg-forest/8 flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 4 13c0-4 4-9 7-11 3 2 7 7 7 11a7 7 0 0 1-7 7zM11 9v11" />
                  </svg>
                </span>
                <div>
                  <p className="text-forest font-semibold text-[15px] leading-tight">Fresh Ingredients</p>
                  <p className="text-ink-muted text-[13px] leading-tight mt-0.5">Locally sourced. Always fresh.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 lg:mt-2 bg-cream-100/55 backdrop-blur-sm border border-forest/8 rounded-[28px] px-4 md:px-8 py-5 md:py-6 relative z-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-2 md:divide-x divide-forest/10">
            <Stat icon="leaf" value="50,000+" label="Meals Served Monthly" />
            <Stat icon="building" value="120+" label="Corporate Partners" />
            <Stat icon="heart" value="98%" label="Client Satisfaction" />
            <Stat icon="pin" value="5+" label="Cities We Serve" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: 'leaf' | 'building' | 'heart' | 'pin'; value: string; label: string }) {
  const icons: Record<string, JSX.Element> = {
    leaf: (
      <path d="M11 20A7 7 0 0 1 4 13c0-4 4-9 7-11 3 2 7 7 7 11a7 7 0 0 1-7 7zM11 9v11" />
    ),
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 7h.01M9 11h.01M9 15h.01M15 7h.01M15 11h.01M15 15h.01M12 21v-4" />
      </>
    ),
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21l8.84-8.61a5.5 5.5 0 0 0 0-7.78z" />,
    pin: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  };

  return (
    <div className="flex items-center gap-4 md:pl-8 md:first:pl-2">
      <div className="w-14 h-14 rounded-full bg-forest/6 flex items-center justify-center shrink-0">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {icons[icon]}
        </svg>
      </div>
      <div className="min-w-0">
        <p className="font-display text-forest text-[32px] md:text-[34px] leading-none">{value}</p>
        <p className="text-ink-muted text-[13px] mt-1.5">{label}</p>
        <span className="block w-6 h-px bg-forest/30 mt-2" />
      </div>
    </div>
  );
}
