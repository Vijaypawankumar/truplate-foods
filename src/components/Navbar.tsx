'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Wellness Meals', href: '#meals' },
  { label: 'Corporate & Events', href: '#corporate' },
  { label: 'Why TruPlate', href: '#nutrition' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view to highlight the nav.
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive('#' + visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-cream-50/80 shadow-[0_1px_0_rgba(15,61,46,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-8xl px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link href="#home" className="flex items-center shrink-0" aria-label="TruPlate Foods">
          <Image
            src="/assets/logos/truplate-logo-dark.svg"
            alt="TruPlate Foods"
            width={148}
            height={44}
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium tracking-[-0.005em] transition-colors relative ${
                  isActive ? 'text-forest' : 'text-ink-soft hover:text-forest'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 mx-auto h-[2px] w-5 bg-forest rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-forest text-cream-50 rounded-full px-6 py-3 text-[14px] font-medium hover:bg-forest-700 transition-colors group"
          >
            Book a Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="w-11 h-11 rounded-full border border-forest/15 bg-white/60 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M1 1h16M1 7h16M1 13h16" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-cream-50 border-t border-forest/10">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-ink-soft hover:text-forest font-medium"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-forest text-cream-50 rounded-full px-6 py-3 text-sm font-medium"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
