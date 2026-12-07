'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './Navigation';

const labelCls =
  'block text-[10px] uppercase tracking-[0.24em] text-muted-foreground';
const inputCls =
  'mt-1.5 w-full border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground/45 transition-colors focus:border-foreground focus:outline-none';

const emptyForm = {
  name: '',
  spouseName: '',
  email: '',
  phone: '',
  eventType: '',
  customEventType: '',
  weddingDate: '',
  eventDate: '',
  location: '',
  guests: '',
  referral: '',
  message: '',
  website: '', // honeypot
};

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isWedding =
    Boolean(formData.eventType?.trim().toLowerCase().includes('wedding')) ||
    Boolean(formData.customEventType?.trim().toLowerCase().includes('wedding'));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const eventParam = params.get('event') || params.get('type') || params.get('service');
    if (eventParam) {
      const lower = eventParam.toLowerCase();
      const resolved = lower.includes('wedding')
        ? 'Wedding'
        : lower.includes('editorial')
        ? 'Editorial'
        : lower.includes('portrait')
        ? 'Portrait'
        : eventParam;
      const timer = setTimeout(() => {
        setFormData((prev) => ({ ...prev, eventType: resolved }));
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'weddingDate') next.eventDate = value;
      if (name === 'eventDate') next.weddingDate = value;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.website) return; // honeypot triggered
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage('Please enter your name and email address.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />

      <main className="mx-auto flex w-full max-w-[1680px] flex-1 items-center px-6 py-12 md:px-12 md:py-16 lg:px-16">
        <div className="grid w-full grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Uncropped Museum Plate + Direct Studio Directory */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <figure>
              <div className="bg-muted p-4 sm:p-6">
                <Image
                  src="/20260109_154819 (1).jpg"
                  alt="The Shoreline Dancer by Kwaku Ntiri"
                  width={1500}
                  height={2000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="mx-auto block h-auto max-h-[52vh] w-auto object-contain"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-xs">
                <span className="font-serif italic text-foreground">The Shoreline Dancer</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Accra Coast Study
                </span>
              </figcaption>
            </figure>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 text-xs sm:grid-cols-2">
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Direct Correspondence
                </p>
                <p>
                  <a
                    href="mailto:glitchstudioz@outlook.com"
                    className="text-foreground transition-opacity hover:opacity-60"
                  >
                    glitchstudioz@outlook.com
                  </a>
                </p>
                <p>
                  <a
                    href="https://wa.me/233209742331"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    WhatsApp +233 20 974 2331
                  </a>
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Studio Base
                </p>
                <p className="text-foreground">East Legon, Accra</p>
                <p className="text-muted-foreground">Available Worldwide</p>
              </div>
            </div>
          </div>

          {/* Right Column: Balanced Single-Frame Commission Form */}
          <div className="flex flex-col justify-between border-t border-border pt-10 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0 xl:pl-20">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="my-auto space-y-6 py-12"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                  Inquiry Received
                </p>
                <h2 className="font-serif text-4xl font-light text-foreground sm:text-5xl">
                  Thank you, <em>{formData.name || 'friend'}.</em>
                </h2>
                <p className="max-w-md text-sm leading-7 text-muted-foreground">
                  Your note is with the studio. We review every commission carefully and reply with availability within 24 to 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData(emptyForm);
                  }}
                  className="inline-block border-b border-foreground pb-1 text-[10px] uppercase tracking-[0.24em] text-foreground transition-opacity hover:opacity-60"
                >
                  Send another inquiry &rarr;
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="my-auto space-y-7">
                <div className="border-b border-border pb-6">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                    Commissions &bull; Portraits &bull; Weddings &bull; Editorial
                  </p>
                  <h1 className="font-serif text-4xl font-light leading-[1.04] tracking-tight text-foreground sm:text-5xl">
                    Inquire with <em>the studio.</em>
                  </h1>
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ama Mensah"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelCls}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelCls}>
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+233 ..."
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="eventType" className={labelCls}>
                      Commission Type
                    </label>
                    <div className="relative">
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className={`${inputCls} cursor-pointer appearance-none pr-8`}
                      >
                        <option value="" className="bg-background text-foreground">
                          Select type...
                        </option>
                        <option value="Portrait" className="bg-background text-foreground">
                          Portrait Session
                        </option>
                        <option value="Wedding" className="bg-background text-foreground">
                          Wedding / Union
                        </option>
                        <option value="Editorial" className="bg-background text-foreground">
                          Editorial / Commercial
                        </option>
                        <option
                          value="Engagement / Couple Session"
                          className="bg-background text-foreground"
                        >
                          Couple / Engagement
                        </option>
                        <option value="Print Acquisition" className="bg-background text-foreground">
                          Print Acquisition
                        </option>
                        <option value="Other" className="bg-background text-foreground">
                          Other
                        </option>
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-1 flex items-center text-xs text-muted-foreground"
                      >
                        &#9662;
                      </span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {formData.eventType === 'Other' && (
                      <motion.div
                        key="custom-event"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <label htmlFor="customEventType" className={labelCls}>
                          Specify Commission
                        </label>
                        <input
                          type="text"
                          id="customEventType"
                          name="customEventType"
                          placeholder="Describe project..."
                          value={formData.customEventType}
                          onChange={handleChange}
                          className={inputCls}
                        />
                      </motion.div>
                    )}

                    {isWedding && (
                      <motion.div
                        key="spouse-field"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <label htmlFor="spouseName" className={labelCls}>
                          Partner&apos;s Name
                        </label>
                        <input
                          type="text"
                          id="spouseName"
                          name="spouseName"
                          value={formData.spouseName}
                          onChange={handleChange}
                          placeholder="Partner's name"
                          className={inputCls}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label htmlFor={isWedding ? 'weddingDate' : 'eventDate'} className={labelCls}>
                      {isWedding ? 'Wedding Date' : 'Preferred Date'}
                    </label>
                    <input
                      type="text"
                      id={isWedding ? 'weddingDate' : 'eventDate'}
                      name={isWedding ? 'weddingDate' : 'eventDate'}
                      value={
                        isWedding
                          ? formData.weddingDate
                          : formData.eventDate || formData.weddingDate
                      }
                      onChange={handleChange}
                      placeholder="e.g. March 2027"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className={labelCls}>
                      Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Accra, venue, or city"
                      className={inputCls}
                    />
                  </div>

                  {isWedding && (
                    <div>
                      <label htmlFor="guests" className={labelCls}>
                        Estimated Guests
                      </label>
                      <input
                        type="text"
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        placeholder="Approximate count"
                        className={inputCls}
                      />
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={labelCls}>
                      Project Notes &amp; Vision
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about what you are planning, timeline, or ideas..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p className="text-xs text-red-600">{errorMessage}</p>
                )}

                <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-muted-foreground">
                    Response time: 24 &ndash; 48 hours.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-3 border border-foreground bg-foreground px-8 py-3.5 text-[10px] uppercase tracking-[0.24em] text-background transition-colors duration-300 hover:bg-transparent hover:text-foreground disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
