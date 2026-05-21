'use client';

import Image from 'next/image';

const LINKS = {
  Explore: ['Wellness Meals', 'Corporate & Events', 'Why TruPlate', 'About Us', 'Contact'],
  Services: ['Office Meals', 'Wellness Programs', 'Executive Catering', 'Corporate Events', 'Custom Solutions'],
  Company: ['Our Story', 'Careers', 'Sustainability', 'Blog', 'Partner With Us'],
};

const SOCIAL = ['linkedin', 'instagram', 'facebook', 'twitter', 'youtube', 'mail'] as const;

export default function Footer() {
  return (
    <footer id="about" className="px-4 lg:px-8 pb-4 pt-12">
      <div className="relative max-w-8xl mx-auto bg-forest-700 text-cream-50 rounded-[28px] overflow-hidden">
        {/* botanical outlines */}
        <Image
          src="/assets/decor/botanical-outline-left.svg"
          alt=""
          width={300}
          height={520}
          className="absolute -left-2 top-1/2 -translate-y-1/2 h-full w-auto opacity-[0.12] pointer-events-none"
          aria-hidden
        />
        <Image
          src="/assets/decor/botanical-outline-right.svg"
          alt=""
          width={300}
          height={520}
          className="absolute -right-2 top-1/2 -translate-y-1/2 h-full w-auto opacity-[0.12] pointer-events-none"
          aria-hidden
        />

        <div className="relative px-6 md:px-12 lg:px-16 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
            {/* Brand */}
            <div>
              <Image src="/assets/logos/truplate-logo-light.svg" alt="TruPlate Foods" width={160} height={48} />
              <p className="mt-6 text-cream-50/75 text-[14.5px] leading-[1.65] max-w-xs">
                Real food, designed for wellness. Nutrition-first meals for modern lifestyles,
                workplaces, and events.
              </p>
              <div className="mt-6 flex items-center gap-2 max-w-[200px]">
                <span className="flex-1 h-px bg-cream-50/20" />
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path d="M8 1c-2 3-5 3-7 3 2 0 5 0 7 3 2-3 5-3 7-3-2 0-5 0-7-3z" stroke="#6B8E76" strokeWidth="1.2" />
                </svg>
                <span className="flex-1 h-px bg-cream-50/20" />
              </div>
              <div className="mt-6 flex items-center gap-3">
                {SOCIAL.map((s) => (
                  <a
                    key={s}
                    href="#"
                    aria-label={s}
                    className="w-9 h-9 rounded-full border border-cream-50/25 flex items-center justify-center hover:bg-cream-50/10 transition-colors"
                  >
                    <SocialIcon name={s} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(LINKS).map(([title, items]) => (
              <div key={title}>
                <h3 className="text-[#6B8E76] font-display text-[22px] mb-2">{title}</h3>
                <span className="block w-10 h-px bg-[#6B8E76]/60 mb-5" />
                <ul className="space-y-3">
                  {items.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-cream-50/85 hover:text-cream-50 text-[14.5px] transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-cream-50/12 flex flex-col md:flex-row justify-between items-center gap-4 text-cream-50/70 text-[13px]">
            <p>© 2024 TruPlate Foods Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-cream-50 transition-colors">Privacy Policy</a>
              <span className="text-cream-50/30">|</span>
              <a href="#" className="hover:text-cream-50 transition-colors">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#FBF6EC',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'linkedin':
      return (
        <svg {...common}>
          <rect x="3" y="9" width="4" height="12" rx="0.5" />
          <circle cx="5" cy="5" r="2" />
          <path d="M10 21V9h4v2c.5-1.5 2-2.5 4-2.5 3 0 4 2 4 5v7.5h-4v-7c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5V21h-4z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="#FBF6EC" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M14 21v-8h3l.5-4H14V6.5c0-1 .5-1.5 1.5-1.5H18V1.5c-.5 0-1.8-.5-3.5-.5C12 1 10 2.5 10 5.5V9H7v4h3v8h4z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg {...common}>
          <path d="M22 5.8a8.5 8.5 0 0 1-2.36.64A4.13 4.13 0 0 0 21.45 4a8.22 8.22 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.6 11.6 0 0 1 3 4.16a4.1 4.1 0 0 0 1.27 5.47A4 4 0 0 1 2.4 9v.05a4.1 4.1 0 0 0 3.3 4 4 4 0 0 1-1.86.07 4.1 4.1 0 0 0 3.83 2.85A8.24 8.24 0 0 1 2 17.54a11.6 11.6 0 0 0 6.28 1.84c7.5 0 11.6-6.2 11.6-11.6 0-.18 0-.36-.01-.54A8.3 8.3 0 0 0 22 5.8z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="2" y="6" width="20" height="12" rx="3" />
          <path d="M10 9l5 3-5 3V9z" fill="#FBF6EC" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    default:
      return null;
  }
}
