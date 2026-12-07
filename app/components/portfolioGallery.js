'use client';

import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryImages, categories as categoryNames } from '../data/galleryImages';
import { imageSizes, getRatio } from '../data/imageSizes';
import CommentSection from './commentSection';

function packJustifiedRows(images, targetRatioSum) {
  if (targetRatioSum <= 1) {
    return images.map((img) => ({
      items: [{ image: img, ratio: getRatio(img.src) }],
      sum: getRatio(img.src),
      isIncomplete: false,
    }));
  }

  const rows = [];
  let current = [];
  let sum = 0;

  images.forEach((img, idx) => {
    const ratio = getRatio(img.src);
    current.push({ image: img, ratio, globalIndex: idx });
    sum += ratio;

    if (sum >= targetRatioSum) {
      rows.push({ items: current, sum, isIncomplete: false });
      current = [];
      sum = 0;
    }
  });

  if (current.length > 0) {
    rows.push({
      items: current,
      sum,
      isIncomplete: sum < targetRatioSum * 0.78,
    });
  }

  return rows;
}

export default function PortfolioGallery({
  initialCategory = 'all',
  hideFilters = false,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [showBio, setShowBio] = useState(false);
  const [targetRatio, setTargetRatio] = useState(3.35);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // Newest works first
  const displayImages = useMemo(() => [...galleryImages].reverse(), []);

  // Sync initial category from ?category= query string when navigated from home
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && categoryNames.some((c) => c.id === cat && c.id !== 'wedding')) {
      const timer = setTimeout(() => setActiveCategory(cat), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  // Responsive target aspect-ratio sum per justified row
  useEffect(() => {
    const updateRatio = () => {
      const w = window.innerWidth;
      if (w < 640) setTargetRatio(0.5); // 1 per row on phones
      else if (w < 1024) setTargetRatio(2.1); // ~2-3 per row on tablets
      else if (w < 1440) setTargetRatio(3.25); // ~3-4 per row on laptops
      else setTargetRatio(3.85); // ~4-5 per row on wide screens
    };
    updateRatio();
    window.addEventListener('resize', updateRatio);
    return () => window.removeEventListener('resize', updateRatio);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showBio || selectedImage ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showBio, selectedImage]);

  const categories = useMemo(
    () =>
      categoryNames.map((cat) => ({
        id: cat.id,
        name: cat.label,
        count:
          cat.id === 'all'
            ? displayImages.length
            : displayImages.filter((img) => img.category === cat.id).length,
      })),
    [displayImages]
  );

  const filteredImages = useMemo(
    () =>
      activeCategory === 'all'
        ? displayImages
        : displayImages.filter((img) => img.category === activeCategory),
    [activeCategory, displayImages]
  );

  const justifiedRows = useMemo(
    () => packJustifiedRows(filteredImages, targetRatio),
    [filteredImages, targetRatio]
  );

  const handleImageLoad = (imageId) => {
    setLoadedImages((prev) => new Set(prev).add(imageId));
  };

  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const navigateLightbox = useCallback(
    (direction) => {
      setSelectedImage((current) => {
        if (!current) return current;
        const currentIndex = filteredImages.findIndex((img) => img.id === current.id);
        const list = currentIndex !== -1 ? filteredImages : displayImages;
        const idx = currentIndex !== -1 ? currentIndex : list.findIndex((img) => img.id === current.id);
        const nextIndex = (idx + direction + list.length) % list.length;
        return list[nextIndex];
      });
    },
    [filteredImages, displayImages]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedImage) setSelectedImage(null);
        if (showBio) setShowBio(false);
        return;
      }
      if (!selectedImage) return;
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, showBio, navigateLightbox]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      navigateLightbox(dx < 0 ? 1 : -1);
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const activeLightboxIndex = selectedImage
    ? filteredImages.findIndex((img) => img.id === selectedImage.id)
    : -1;

  return (
    <>
      <section className="relative min-h-screen bg-background font-sans text-foreground">
        <div className="mx-auto max-w-[1680px] px-6 py-10 md:px-12 md:py-14 lg:px-16">
          {/* Minimal Text Filter & Bio Bar */}
          <div className="mb-12 flex flex-col gap-6 border-b border-border md:flex-row md:items-center md:justify-between">
            {!hideFilters ? (
              <nav aria-label="Gallery categories" className="flex flex-wrap items-center gap-7 sm:gap-9">
                {categories.map((category) => {
                  const isActive = activeCategory === category.id;

                  if (category.id === 'wedding') {
                    return (
                      <Link
                        key={category.id}
                        href="/wedding"
                        className="relative pb-4 text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
                      >
                        {category.name}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`relative pb-4 text-[11px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                        isActive
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {category.name}
                      {isActive && (
                        <motion.span
                          layoutId="galleryFilterUnderline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 -bottom-px h-[1.5px] bg-foreground"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            ) : (
              <div />
            )}

            <div className="flex items-center justify-end pb-4">
              <button
                type="button"
                onClick={() => setShowBio(true)}
                className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="h-px w-6 bg-border transition-all duration-300 group-hover:w-9 group-hover:bg-foreground" />
                Artist Statement
              </button>
            </div>
          </div>

          {/* Natural-Aspect Justified Gallery Wall */}
          <div className="space-y-5 sm:space-y-6">
            {justifiedRows.map((row, rowIdx) => (
              <div
                key={`${activeCategory}-row-${rowIdx}`}
                className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6"
              >
                {row.items.map(({ image, ratio }, itemIdx) => {
                  const [w, h] = imageSizes[image.src] || [1600, 1200];

                  return (
                    <motion.article
                      key={image.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: 0.65,
                        delay: itemIdx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ flexGrow: ratio, flexBasis: 0 }}
                      className="group min-w-0 cursor-pointer"
                      onClick={() => openLightbox(image)}
                    >
                      <div className="relative w-full overflow-hidden bg-muted">
                        {!loadedImages.has(image.id) && (
                          <div className="absolute inset-0 z-10 animate-pulse bg-muted" />
                        )}
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={w}
                          height={h}
                          sizes={
                            targetRatio <= 1
                              ? '100vw'
                              : `${Math.round((ratio / Math.max(row.sum, targetRatio)) * 100)}vw`
                          }
                          className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          onLoad={() => handleImageLoad(image.id)}
                          priority={rowIdx === 0}
                          onContextMenu={(e) => e.preventDefault()}
                          draggable={false}
                        />
                      </div>
                    </motion.article>
                  );
                })}

                {/* Spacer keeps incomplete final row at natural scale instead of stretching huge */}
                {row.isIncomplete && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block"
                    style={{
                      flexGrow: Math.max(0, targetRatio - row.sum),
                      flexBasis: 0,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Guestbook / Reflections */}
          <div className="pb-16 md:pb-24">
            <CommentSection />
          </div>
        </div>

        {/* Museum Viewing Room Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-background/98 px-4 py-6 text-foreground backdrop-blur-md sm:px-10 sm:py-8"
              onClick={closeLightbox}
              onContextMenu={(e) => e.preventDefault()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Top Bar */}
              <div
                className="mx-auto flex w-full max-w-[1680px] items-center justify-between border-b border-border pb-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  <span>
                    Plate{' '}
                    {String(
                      activeLightboxIndex !== -1 ? activeLightboxIndex + 1 : 1
                    ).padStart(2, '0')}{' '}
                    / {String(filteredImages.length).padStart(2, '0')}
                  </span>
                  <span className="hidden sm:inline">&bull;</span>
                  <span className="hidden sm:inline">{selectedImage.category}</span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="border border-border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  Close [Esc]
                </button>
              </div>

              {/* Central Uncropped Photograph */}
              <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox(-1);
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center border border-border bg-background/90 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background sm:left-2"
                >
                  &larr;
                </button>

                <motion.div
                  key={selectedImage.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="lightbox-image relative h-full w-full max-w-5xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                    priority
                    onContextMenu={(e) => e.preventDefault()}
                    draggable={false}
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox(1);
                  }}
                  aria-label="Next photograph"
                  className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center border border-border bg-background/90 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background sm:right-2"
                >
                  &rarr;
                </button>
              </div>

              {/* Bottom Wall Plaque */}
              <div
                className="mx-auto flex w-full max-w-[1680px] flex-col justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-end"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <h3 className="font-serif text-xl italic text-foreground sm:text-2xl">
                    {selectedImage.title}
                  </h3>
                  {selectedImage.description && (
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {selectedImage.description}
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Kwaku Ntiri &bull; glitchStudioz
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Curatorial Bio Drawer */}
      <AnimatePresence>
        {showBio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBio(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full max-w-xl overflow-y-auto border-l border-border bg-background p-8 text-foreground sm:p-14"
            >
              <div className="flex items-center justify-between border-b border-border pb-6">
                <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                  Artist Statement
                </span>
                <button
                  type="button"
                  onClick={() => setShowBio(false)}
                  className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Close [Esc]
                </button>
              </div>

              <div className="mt-12 space-y-12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                    Director &amp; Photographer
                  </p>
                  <h2 className="mt-3 font-signature text-5xl text-foreground sm:text-6xl">
                    Kwaku Ntiri Aninakwa
                  </h2>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-light leading-snug sm:text-3xl">
                    Capturing the <em>unseen rhythm</em> of everyday existence.
                  </h3>
                  <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground">
                    <p>
                      glitchStudioz is a photographic practice rooted in Accra, Ghana. Every frame is treated as a quiet dialogue between light, color, and human presence — observing fleeting gestures without artificial staging.
                    </p>
                    <p>
                      Working across portraiture, street documentation, and private commissions, Kwaku Ntiri looks for stillness inside movement and honest character in every subject.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-border pt-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.24em] text-foreground">
                      Natural Proportions
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Works are exhibited uncropped in the exact framing composed through the lens.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.24em] text-foreground">
                      Commissions
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Available in Accra and internationally for portraits, editorial projects, and weddings.
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-8 text-sm space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground mb-3">
                    Direct Contact
                  </p>
                  <p>
                    <a href="mailto:glitchstudioz@outlook.com" className="hover:underline">
                      glitchstudioz@outlook.com
                    </a>
                  </p>
                  <p>
                    <a href="https://wa.me/233209742331" className="hover:underline">
                      +233 20 974 2331
                    </a>
                  </p>
                  <p className="text-muted-foreground">East Legon, Accra</p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
