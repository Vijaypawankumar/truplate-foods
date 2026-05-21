'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.currentTarget as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* decorative ingredients on the right */}
      <Image
        src="/assets/ingredients/tomato-slice.png"
        alt=""
        width={140}
        height={140}
        className="absolute top-12 right-4 w-24 lg:w-28 opacity-95 pointer-events-none select-none"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/large-leaf-2.png"
        alt=""
        width={120}
        height={120}
        className="absolute top-1/2 right-10 w-20 opacity-85 pointer-events-none select-none hidden md:block"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/rosemary.png"
        alt=""
        width={140}
        height={140}
        className="absolute bottom-10 right-20 w-24 opacity-80 pointer-events-none select-none hidden md:block"
        aria-hidden
      />
      <Image
        src="/assets/ingredients/small-leaf-1.png"
        alt=""
        width={80}
        height={80}
        className="absolute bottom-32 right-2 w-16 opacity-80 pointer-events-none select-none"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-cream-50 shadow-[0_8px_60px_rgba(15,61,46,0.06)]"
        >
          {/* Left: dark info panel */}
          <div className="lg:col-span-5 bg-forest text-cream-50 p-10 lg:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.06]" aria-hidden>
              <Image src="/assets/decor/botanical-outline-left.svg" alt="" width={240} height={400} className="absolute -left-6 bottom-0 h-3/4 w-auto" />
            </div>
            <div className="relative">
              <p className="text-gold uppercase tracking-[0.22em] text-[12px] font-semibold">Get in Touch</p>
              <h2 className="font-display mt-4 text-[42px] md:text-[48px] leading-[1.0]">
                Let&rsquo;s Create<br />Something <span className="italic-display text-gold-light">Nourishing</span>
              </h2>
              <span className="inline-flex items-center gap-2 mt-4 text-gold/70">
                <span className="w-9 h-px bg-gold/40" />
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path d="M8 1c-2 3-5 3-7 3 2 0 5 0 7 3 2-3 5-3 7-3-2 0-5 0-7-3z" stroke="#C99A56" strokeWidth="1.2" />
                </svg>
              </span>
              <p className="mt-6 text-cream-50/80 text-[15px] leading-[1.65] max-w-sm">
                Whether you&rsquo;re planning a corporate wellness program or a curated event,
                we&rsquo;d love to hear from you.
              </p>

              <ul className="mt-10 space-y-6">
                <ContactRow icon="phone" label="Call Us" value="+91 98765 43210" />
                <ContactRow icon="whatsapp" label="WhatsApp" value="+91 98765 43210" />
                <ContactRow icon="mail" label="Email Us" value="hello@truplatefoods.com" />
                <ContactRow
                  icon="pin"
                  label="Our Location"
                  value={<>Bangalore, Mumbai, Delhi,<br />Hyderabad, Pune</>}
                />
              </ul>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7 p-10 lg:p-14">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Full Name" name="name" placeholder="Enter your full name" required />
              <Field label="Company Name" name="company" placeholder="Enter your company name" />
              <Field label="Email Address" name="email" type="email" placeholder="Enter your email" required />
              <Field label="Phone Number" name="phone" placeholder="Enter your phone number" />

              <div className="sm:col-span-2">
                <label className="block text-forest font-semibold text-[14px] mb-2">Service Interested In</label>
                <div className="relative">
                  <select
                    name="service"
                    className="w-full appearance-none bg-cream-100/60 border border-forest/10 rounded-xl px-5 py-3.5 text-[15px] text-ink focus:outline-none focus:border-forest/40 transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a Service</option>
                    <option>Daily Office Meals</option>
                    <option>Employee Wellness Programs</option>
                    <option>Executive Catering</option>
                    <option>Corporate Events</option>
                    <option>Custom Solutions</option>
                  </select>
                  <svg className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-forest font-semibold text-[14px] mb-2">Tell us about your requirements</label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full bg-cream-100/60 border border-forest/10 rounded-xl px-5 py-3.5 text-[15px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-forest/40 transition-colors resize-none"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 bg-forest text-cream-50 rounded-full py-4 text-[15px] font-medium hover:bg-forest-700 transition-colors group"
                >
                  {submitted ? (
                    <>
                      Inquiry Sent <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-forest font-semibold text-[14px] mb-2">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-cream-100/60 border border-forest/10 rounded-xl px-5 py-3.5 text-[15px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-forest/40 transition-colors"
      />
    </div>
  );
}

function ContactRow({ icon, label, value }: { icon: 'phone' | 'whatsapp' | 'mail' | 'pin'; label: string; value: React.ReactNode }) {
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
  const icons: Record<string, JSX.Element> = {
    phone: <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72a2 2 0 0 1 1.72 2.02z" /></svg>,
    whatsapp: <svg {...common}><path d="M21 12a9 9 0 1 1-3.84-7.4L21 3l-1.4 3.84A9 9 0 0 1 21 12zM8 10c0 4 3 7 7 7l1-2-2-1c-.5 0-1-1-1-1l-1-2-2-1z" /></svg>,
    mail: <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>,
    pin: <svg {...common}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
  };
  return (
    <li className="flex items-start gap-4">
      <span className="w-11 h-11 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center shrink-0">{icons[icon]}</span>
      <div className="pt-1">
        <p className="text-cream-50 font-semibold text-[15px]">{label}</p>
        <p className="text-cream-50/80 text-[14px] mt-1 leading-[1.5]">{value}</p>
      </div>
    </li>
  );
}
