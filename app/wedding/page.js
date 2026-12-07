'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import { imageSizes, getRatio } from '../data/imageSizes';

const studyPlates = [
  {
    src: '/slider2.webp',
    alt: 'Two people standing together by the ocean surf',
    title: 'By the Water',
    note: 'Couple Study',
  },
  {
    src: '/20250603_123026.jpg',
    alt: 'Quiet preparation portrait',
    title: 'The Finishing Touch',
    note: 'Preparation',
  },
  {
    src: '/img2.jpg',
    alt: 'Monochrome portrait study',
    title: 'Quiet Reflection',
    note: 'Monochrome Study',
  },
];

const offerings = [
  {
    num: '01',
    title: 'Intimate Unions & Traditional Ceremonies',
    detail:
      'Focused documentary coverage for civil weddings, traditional engagements, and family gatherings where presence and family connection come first.',
  },
  {
    num: '02',
    title: 'Full-Day Wedding Documentary',
    detail:
      'From quiet morning preparations through evening celebrations — photographed unobtrusively in natural color and honest black-and-white.',
  },
  {
    num: '03',
    title: 'Engagement & Couple Portraiture',
    detail:
      'Unhurried location sessions along the coast, in the city, or in spaces meaningful to the two of you.',
  },
];

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

export default function WeddingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />

      {/* Hero Spread */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 px-6 py-14 md:px-12 md:py-20 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="lg:col-span-6">
            <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Private Commissions &bull; Weddings &amp; Unions
            </p>
            <h1 className="font-serif text-5xl font-light leading-[1.03] tracking-tight sm:text-6xl xl:text-7xl">
              Unscripted devotion,
              <br />
              <em>quietly preserved.</em>
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-muted-foreground md:text-[15px]">
              We approach weddings the way we approach fine portraiture and street work: attentive to light, unhurried with people, and devoted to the gestures nobody rehearsed.
            </p>
            <p className="mt-4 max-w-lg text-xs leading-6 text-muted-foreground">
              Out of respect for our couples, complete wedding archives are kept private and shared individually upon inquiry.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?event=Wedding"
                className="inline-flex items-center gap-3 border border-foreground bg-foreground px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-background transition-colors duration-300 hover:bg-transparent hover:text-foreground"
              >
                Request Wedding Availability &rarr;
              </Link>
              <Link
                href="/gallery?category=portrait"
                className="inline-flex items-center gap-3 border border-border px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-foreground"
              >
                View Portrait Collection
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="mx-auto max-w-md lg:ml-auto lg:mr-0 lg:max-w-lg">
              <div className="bg-muted p-4 sm:p-6">
                <Image
                  src="/20250810_092505.jpg"
                  alt="Veils of Grace — Woman in white lace"
                  width={1500}
                  height={2000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-xs">
                <span className="font-serif italic text-foreground">Veils of Grace</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Lace &amp; Natural Light Study
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Uncropped Justified Triptych */}
      <section className="border-b border-border py-20 md:py-24">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 lg:px-16">
          <motion.div {...fade} className="mb-10 flex items-end justify-between border-b border-border pb-5">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                01 &mdash; Tonal &amp; Intimate Studies
              </p>
              <h2 className="font-serif text-3xl font-light md:text-4xl">
                Presence Before Performance
              </h2>
            </div>
          </motion.div>

          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-6">
            {studyPlates.map((plate) => {
              const ratio = getRatio(plate.src);
              const [w, h] = imageSizes[plate.src] || [1500, 2000];
              return (
                <motion.figure
                  key={plate.src}
                  {...fade}
                  style={{ flexGrow: ratio, flexBasis: 0 }}
                  className="min-w-0"
                >
                  <div className="overflow-hidden bg-muted">
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      width={w}
                      height={h}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="block h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                    <span className="font-serif text-sm italic text-foreground">{plate.title}</span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      {plate.note}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Offerings */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 lg:px-16">
          <motion.div {...fade} className="mb-12 max-w-xl">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              02 &mdash; Coverage Formats
            </p>
            <h2 className="font-serif text-3xl font-light md:text-5xl">
              Tailored to the rhythm of your day.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 border-t border-border pt-12 md:grid-cols-3 md:gap-12">
            {offerings.map((item) => (
              <motion.div key={item.num} {...fade} className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                  {item.num}
                </span>
                <h3 className="font-serif text-2xl font-light leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
