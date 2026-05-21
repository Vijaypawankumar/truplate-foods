'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const FEATURES = [
  {
    icon: 'calendar',
    title: 'Daily Office Meals',
    body: 'Nutritious, delicious meals delivered daily to keep your teams healthy, happy, and productive.',
  },
  {
    icon: 'users',
    title: 'Employee Wellness Programs',
    body: 'Curated nutrition programs and workshops to build healthier habits and stronger teams.',
  },
  {
    icon: 'dome',
    title: 'Executive Catering',
    body: 'Premium meal experiences for board meetings, leadership offsites, and VIP guests.',
  },
  {
    icon: 'event',
    title: 'Curated Corporate Events',
    body: 'From small gatherings to large-scale events, we cater with creativity and precision.',
  },
] as const;

const STATS = [
  { icon: 'building', value: '150+', label: 'Happy Companies' },
  { icon: 'dome', value: '2M+', label: 'Meals Delivered' },
  { icon: 'laurel', value: '10+', label: 'Years of Excellence' },
  { icon: 'clock', value: '99%', label: 'On-time Delivery' },
];

export default function Corporate() {
  return (
    <section id="corporate" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-8xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left — heading + features */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
              >
                <p className="eyebrow">Corporate Wellness Experience</p>
                <h2 className="font-display text-forest mt-5 text-[40px] md:text-[50px] leading-[1.05]">
                  Wellness Solutions <span className="italic-display">for Modern</span> Workplaces
                </h2>
                <div className="mt-4">
                  <LeafDivider />
                </div>
                <p className="mt-6 text-ink-soft text-[16px] leading-[1.65]">
                  We create experiences that nourish teams and elevate workplace culture.
                  Healthy teams. Happier workplaces. Stronger results.
                </p>
                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-3 bg-forest text-cream-50 rounded-full pl-7 pr-3 py-2.5 text-[15px] font-medium hover:bg-forest-700 transition-colors group"
                >
                  <span className="py-1.5">Explore Corporate Solutions</span>
                  <span className="w-9 h-9 rounded-full bg-cream-50/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </motion.div>

              {/* Timeline list */}
              <div className="relative">
                <span className="absolute left-5 top-5 bottom-5 w-px bg-forest/15" aria-hidden />
                <ul className="space-y-8">
                  {FEATURES.map((f, i) => (
                    <motion.li
                      key={f.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, delay: i * 0.08 }}
                      className="relative pl-16"
                    >
                      <span className="absolute left-0 top-0 w-10 h-10 rounded-full bg-forest text-cream-50 flex items-center justify-center">
                        <FeatureIcon name={f.icon} />
                      </span>
                      <h3 className="font-display text-forest text-[20px] leading-tight mb-2">{f.title}</h3>
                      <p className="text-ink-soft text-[14px] leading-[1.6]">{f.body}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right — image + floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/assets/corporate/office-dining.webp"
                alt="Team enjoying meals at the office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-8 -left-6 md:-left-12 bg-forest text-cream-50 rounded-2xl px-6 py-5 shadow-2xl border border-forest-700 hidden sm:block">
              <div className="space-y-4">
                {STATS.map((s) => (
                  <div key={s.label} className="flex items-center gap-4">
                    <StatIcon name={s.icon} />
                    <div>
                      <p className="font-display text-gold-light text-[26px] leading-none">{s.value}</p>
                      <p className="text-cream-50/70 text-[12px] mt-1">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom stat bar (dark) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-24 bg-forest text-cream-50 rounded-3xl px-6 md:px-12 py-10 relative overflow-hidden"
        >
          {/* faint botanicals on dark bar */}
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none" aria-hidden>
            <Image src="/assets/decor/botanical-outline-left.svg" alt="" width={200} height={200} className="absolute left-0 top-0 h-full w-auto" />
            <Image src="/assets/decor/botanical-outline-right.svg" alt="" width={200} height={200} className="absolute right-0 top-0 h-full w-auto" />
          </div>
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:divide-x divide-cream-50/15">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center px-4">
                <div className="w-10 h-10 mb-3 text-gold-light">
                  <StatIconLarge name={s.icon} />
                </div>
                <p className="font-display text-[40px] md:text-[44px] leading-none">{s.value}</p>
                <p className="text-cream-50/70 text-[13px] mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LeafDivider() {
  return (
    <span className="inline-flex items-center gap-2 text-[#6B8E76]">
      <span className="w-9 h-px bg-[#6B8E76]/50" />
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
        <path d="M8 1c-2 3-5 3-7 3 2 0 5 0 7 3 2-3 5-3 7-3-2 0-5 0-7-3z" stroke="#6B8E76" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

function FeatureIcon({ name }: { name: 'calendar' | 'users' | 'dome' | 'event' }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#C99A56',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M3 20c1-3 4-5 6-5s5 2 6 5M14 20c.5-2 2-3.5 4-3.5s3.5 1.5 4 3.5" />
        </svg>
      );
    case 'dome':
      return (
        <svg {...common}>
          <path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 5v3" />
          <circle cx="12" cy="4" r="1" />
        </svg>
      );
    case 'event':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2" />
        </svg>
      );
  }
}

function StatIcon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#C99A56',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return <StatIconBody name={name} common={common} />;
}
function StatIconLarge({ name }: { name: string }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#C99A56',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return <StatIconBody name={name} common={common} />;
}
function StatIconBody({ name, common }: { name: string; common: any }) {
  switch (name) {
    case 'building':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <path d="M9 7h.01M9 11h.01M9 15h.01M15 7h.01M15 11h.01M15 15h.01M12 21v-4" />
        </svg>
      );
    case 'dome':
      return (
        <svg {...common}>
          <path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 5v3" />
          <circle cx="12" cy="4" r="1" />
        </svg>
      );
    case 'laurel':
      return (
        <svg {...common}>
          <path d="M12 21V8M6 8c0-3 3-5 6-5s6 2 6 5c0 2-2 4-3 4M6 8c0 2 2 4 3 4M5 15c0-2 2-3 4-3M19 15c0-2-2-3-4-3M7 19c0-2 2-3 3-3M17 19c0-2-2-3-3-3" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    default:
      return null;
  }
}
