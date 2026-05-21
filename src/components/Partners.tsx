'use client';

const PARTNERS = [
  'Nexus Technologies',
  'Swiggy',
  'Google India',
  'Zerodha',
  'Freshworks',
  'Razorpay',
  'Postman',
  'CRED',
];

export default function Partners() {
  // Duplicate the list so the marquee can loop seamlessly.
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <section className="relative py-14 lg:py-16 bg-forest text-cream-50 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <p className="text-center text-cream-50/60 text-[13px] font-semibold uppercase tracking-[0.22em] mb-9">
          Trusted by 150+ forward-thinking companies
        </p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-16 px-8">
          {loop.map((name, i) => (
            <span
              key={i}
              className="font-display text-cream-50/55 text-[26px] md:text-[30px] whitespace-nowrap hover:text-cream-50 transition-colors"
            >
              {name}
            </span>
          ))}
        </div>

        {/* edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-forest to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-forest to-transparent pointer-events-none" />
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
