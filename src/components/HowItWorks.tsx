'use client';

import { motion } from 'framer-motion';

type Step = {
  num: string;
  title: string;
  body: string;
  icon: 'chat' | 'menu' | 'truck' | 'pulse';
};

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Consultation',
    body: 'We learn your team’s goals, dietary needs, and culture to shape the right program.',
    icon: 'chat',
  },
  {
    num: '02',
    title: 'Menu Design',
    body: 'Our chefs and nutritionists craft seasonal, macro-balanced menus tailored to you.',
    icon: 'menu',
  },
  {
    num: '03',
    title: 'Fresh Delivery',
    body: 'Meals are prepared in pristine kitchens and delivered on time, every time.',
    icon: 'truck',
  },
  {
    num: '04',
    title: 'Wellness Tracking',
    body: 'We measure satisfaction and impact, refining the experience month over month.',
    icon: 'pulse',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-28 overflow-hidden bg-cream-50">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="eyebrow">How It Works</p>
          <h2 className="font-display text-forest mt-5 text-[40px] md:text-[52px] leading-[1.04]">
            A Seamless Path to <span className="italic-display">Better Eating</span>
          </h2>
          <p className="mt-5 text-ink-soft text-[16px] leading-[1.65]">
            From first conversation to ongoing care, every step is designed to be effortless for
            you and nourishing for your people.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative">
          {/* connecting line on desktop */}
          <span className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-px bg-forest/15" aria-hidden />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative w-[88px] h-[88px] rounded-full bg-cream-50 border border-forest/10 shadow-[0_8px_24px_rgba(15,61,46,0.08)] flex items-center justify-center mb-6 z-10">
                <StepIcon name={step.icon} />
                <span className="absolute -top-2 -right-1 w-8 h-8 rounded-full bg-forest text-cream-50 text-[13px] font-semibold flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <h3 className="font-display text-forest text-[24px] leading-tight mb-2">{step.title}</h3>
              <p className="text-ink-soft text-[14.5px] leading-[1.6] max-w-[230px]">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepIcon({ name }: { name: 'chat' | 'menu' | 'truck' | 'pulse' }) {
  const common = {
    width: 34,
    height: 34,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#0F3D2E',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'chat':
      return (
        <svg {...common}>
          <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-.9-3.8A8.38 8.38 0 0 1 12.5 3a8.38 8.38 0 0 1 8.5 8.5z" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 5h16M4 5v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5M8 9h8M8 13h8M8 17h5" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...common}>
          <path d="M1 3h13v11H1zM14 7h4l3 3v4h-7M5.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
        </svg>
      );
    case 'pulse':
      return (
        <svg {...common}>
          <path d="M3 12h4l2-7 4 14 2-7h6" />
        </svg>
      );
  }
}
