'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import { galleryImages } from './data/galleryImages';
import { imageSizes, getRatio } from './data/imageSizes';

const heroPlates = [
  {
    src: '/slider1.webp',
    alt: 'People beside a fishing boat on the beach',
    title: 'Coastal Stories',
    meta: 'Jamestown Shore, Accra',
  },
  {
    src: '/slider2.webp',
    alt: 'Two people standing in the surf',
    title: 'By the Water',
    meta: 'Atlantic Tide Study',
  },
  {
    src: '/slider3.webp',
    alt: 'A vintage car passing through an Accra street',
    title: 'Street Memories',
    meta: 'Accra Central Transit',
  },
];

// Curated rows of uncropped works using their true natural aspect ratios
const curatedRowIds = [
  [51, 42, 48], // Landscape (4:3) + Portrait (3:4) + Landscape (3:2)
  [4, 37, 44, 50], // Portrait + Landscape + Portrait + Portrait
];

const seriesIndex = [
  {
    num: '01',
    title: 'Portraits',
    category: 'portrait',
    href: '/gallery?category=portrait',
    note: 'Intimate character studies in natural light',
    count: galleryImages.filter((i) => i.category === 'portrait').length,
  },
  {
    num: '02',
    title: 'Street Studies',
    category: 'street',
    href: '/gallery?category=street',
    note: 'Movement, architecture, and everyday rhythm in Accra',
    count: galleryImages.filter((i) => i.category === 'street').length,
  },
  {
    num: '03',
    title: 'Archive',
    category: 'archive',
    href: '/gallery?category=archive',
    note: 'Quiet observations, geometry, and tonal studies',
    count: galleryImages.filter((i) => i.category === 'archive').length,
  },
  {
    num: '04',
    title: 'Weddings & Unions',
    category: 'wedding',
    href: '/wedding',
    note: 'Private documentary coverage for couples and families',
    count: 'Commission',
  },
];

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

let hasShownIntro = false;

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(!hasShownIntro);

  useEffect(() => {
    if (!isLoading) return;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setIsLoading(false);
      hasShownIntro = true;
      document.body.style.overflow = 'unset';
    }, 1800);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((index) => (index + 1) % heroPlates.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentPlate = heroPlates[activeSlide];

  const curatedRows = curatedRowIds.map((row) =>
    row.map((id) => galleryImages.find((img) => img.id === id)).filter(Boolean)
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="brand-logo-frame aspect-[664/323] w-[min(45vw,210px)]"
              aria-label="glitchStudioz"
            >
              <Image
                src="/logo.png"
                alt="glitchStudioz logo"
                width={1819}
                height={2551}
                priority
                loading="eager"
                className="brand-logo-image"
              />
            </motion.div>
            <motion.div
              className="mt-4 h-px w-28 overflow-hidden bg-border"
            >
              <motion.div
                className="h-full bg-foreground"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-BLEED HERO SLIDESHOW */}
      <section className="relative flex h-[100svh] min-h-[680px] flex-col justify-end overflow-hidden bg-black text-white">
        <Navigation transparent />

        {/* Full-screen background plates */}
        <div className="absolute inset-0">
          {heroPlates.map((plate, index) => {
            const isActive = index === activeSlide;
            return (
              <motion.div
                key={plate.src}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.04,
                }}
                transition={{
                  opacity: { duration: 1.3, ease: [0.4, 0, 0.2, 1] },
                  scale: { duration: 7.5, ease: 'easeOut' },
                }}
                className={`pointer-events-none absolute inset-0 ${
                  isActive ? 'z-10' : 'z-0'
                }`}
              >
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Subtle editorial gradient for legibility */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/45 via-black/10 to-black/75" />

        {/* Overlaid Hero Copy & Slide Controls */}
        <div className="relative z-20 mx-auto w-full max-w-[1680px] px-6 pb-12 pt-32 md:px-12 md:pb-16 lg:px-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-5 text-[10px] uppercase tracking-[0.34em] text-white/75">
                glitchStudioz &bull; Accra, Ghana
              </p>
              <h1 className="font-serif text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                Honest moments,
                <br />
                <em className="font-light text-white/90">beautifully told.</em>
              </h1>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/80 md:text-base">
                Colorful, natural photographs for the people and places you want to remember.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-3 border border-white bg-white px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white"
                >
                  Explore Collection ({galleryImages.length})
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-white/45 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
                >
                  Commission a Shoot
                </Link>
              </div>
            </div>

            {/* Slide Switcher & Plate Label */}
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex items-baseline gap-4 text-[10px] uppercase tracking-[0.24em] text-white/75">
                <span>{currentPlate.title}</span>
                <span className="font-serif text-2xl font-light tracking-normal text-white">
                  0{activeSlide + 1}
                  <span className="px-1.5 text-white/40">/</span>
                  0{heroPlates.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {heroPlates.map((plate, index) => (
                  <button
                    key={plate.src}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show slide ${index + 1}: ${plate.title}`}
                    className="py-2"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-500 ${
                        index === activeSlide
                          ? 'w-11 bg-white'
                          : 'w-5 bg-white/35 hover:bg-white/65'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS — Natural aspect-ratio justified rows (uncropped) */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 lg:px-16">
          <motion.div
            {...fade}
            className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-6 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                01 &mdash; Selected Plates
              </p>
              <h2 className="font-serif text-3xl font-light md:text-5xl">
                From the Permanent Collection
              </h2>
            </div>
            <Link
              href="/gallery"
              className="w-fit border-b border-foreground pb-1 text-[10px] uppercase tracking-[0.24em] transition-opacity hover:opacity-60"
            >
              View all {galleryImages.length} works &rarr;
            </Link>
          </motion.div>

          <div className="space-y-5 md:space-y-6">
            {curatedRows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6"
              >
                {row.map((image) => {
                  const ratio = getRatio(image.src);
                  const [w, h] = imageSizes[image.src] || [1500, 2000];
                  return (
                    <motion.article
                      key={image.id}
                      {...fade}
                      style={{ flexGrow: ratio, flexBasis: `${ratio * 180}px` }}
                      className="group min-w-0"
                    >
                      <Link href="/gallery" className="block overflow-hidden bg-muted">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={w}
                          height={h}
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="h-auto w-full block transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURATORIAL STATEMENT / STUDIO */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-16">
          <motion.div {...fade} className="lg:col-span-5">
            <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              02 &mdash; Curatorial Note
            </p>
            <h2 className="font-serif text-3xl font-light leading-[1.12] md:text-5xl">
              Photographs that preserve the weight of the air inside the frame.
            </h2>
            <div className="mt-7 space-y-5 text-sm leading-7 text-muted-foreground md:text-[15px]">
              <p>
                Working between street realism and editorial portraiture, we photograph people and places without forced staging — the laughter, the quiet glances, and the unrepeatable seconds in between.
              </p>
              <p>
                Every image is presented uncropped in its native proportions, respecting the geometry and stillness of the moment it was made.
              </p>
            </div>
            <div className="mt-9 flex items-center gap-8">
              <div>
                <p className="font-signature text-4xl text-foreground/90">Kwaku Ntiri</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Director &amp; Photographer
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fade}
            className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end lg:col-span-7"
          >
            <div className="sm:col-span-5 overflow-hidden bg-muted">
              <Image
                src="/20250811_143808.jpg"
                alt="A vivid portrait with braided hair"
                width={1500}
                height={2000}
                sizes="(max-width: 640px) 100vw, 25vw"
                className="h-auto w-full block"
              />
            </div>

            <div className="sm:col-span-7 overflow-hidden bg-muted">
              <Image
                src="/20241006_115243.jpg"
                alt="A candid moment on an Accra street"
                width={2000}
                height={1500}
                sizes="(max-width: 640px) 100vw, 35vw"
                className="h-auto w-full block"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERIES DIRECTORY */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 lg:px-16">
          <motion.div {...fade} className="mb-12">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              03 &mdash; Exhibition Rooms
            </p>
            <h2 className="font-serif text-3xl font-light md:text-5xl">Index by Discipline</h2>
          </motion.div>

          <div className="border-t border-border">
            {seriesIndex.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="group grid grid-cols-12 items-baseline gap-4 border-b border-border py-7 transition-colors hover:bg-muted/60 px-2 sm:px-4"
              >
                <span className="col-span-2 sm:col-span-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {item.num}
                </span>
                <span className="col-span-7 sm:col-span-4 font-serif text-2xl font-light transition-transform duration-300 group-hover:translate-x-1.5 md:text-4xl">
                  {item.title}
                </span>
                <span className="col-span-12 order-last sm:order-none sm:col-span-5 text-sm text-muted-foreground">
                  {item.note}
                </span>
                <span className="col-span-3 sm:col-span-2 text-right text-[10px] uppercase tracking-[0.24em] text-foreground">
                  {typeof item.count === 'number' ? `${item.count} Works` : item.count} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
