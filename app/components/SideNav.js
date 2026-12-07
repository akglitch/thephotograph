'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeToggle from './ThemeToggle';

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'Collection', href: '/gallery' },
  { name: 'Weddings', href: '/wedding' },
  { name: 'Inquire', href: '/contact' },
];

export default function SideNav({
  variant = 'default',
  className = '',
  isOpen: controlledIsOpen,
  onOpenChange,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleOpen = useCallback(() => {
    if (isControlled) {
      onOpenChange?.(true);
    } else {
      setInternalIsOpen(true);
    }
  }, [isControlled, onOpenChange]);

  const handleClose = useCallback(() => {
    if (isControlled) {
      onOpenChange?.(false);
    } else {
      setInternalIsOpen(false);
    }
  }, [isControlled, onOpenChange]);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      if (isOpen) {
        const timer = setTimeout(() => handleClose(), 0);
        return () => clearTimeout(timer);
      }
    }
  }, [pathname, isOpen, handleClose]);

  return (
    <>
      {/* Clean borderless icon trigger */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-side-nav"
        className={`inline-flex items-center justify-center p-2 transition-opacity hover:opacity-65 ${
          variant === 'light' ? 'text-white' : 'text-foreground'
        } ${className}`}
      >
        <Bars2Icon className="h-6 w-6 stroke-[1.5]" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="mobile-nav-overlay"
                id="mobile-side-nav"
                role="dialog"
                aria-modal="true"
                aria-label="Site navigation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="fixed inset-0 z-[1000] flex h-[100dvh] flex-col justify-between bg-background px-6 py-5 text-foreground"
              >
                {/* Top bar matching header */}
                <div className="flex h-10 items-center justify-between">
                  <Link
                    href="/"
                    onClick={handleClose}
                    aria-label="glitchStudioz home"
                    className="brand-logo-frame nav-brand-logo"
                  >
                    <Image
                      src="/logo.png"
                      alt="glitchStudioz"
                      width={1819}
                      height={2551}
                      priority
                      loading="eager"
                      className="brand-logo-image"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close navigation menu"
                    className="p-2 text-foreground transition-opacity hover:opacity-60"
                  >
                    <XMarkIcon className="h-6 w-6 stroke-[1.5]" />
                  </button>
                </div>

                {/* Simple, clean links */}
                <nav className="flex flex-col gap-6">
                  {navigationLinks.map((item) => {
                    const isActive =
                      item.href === '/'
                        ? pathname === '/'
                        : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={handleClose}
                        className={`w-fit font-serif text-3xl font-light transition-colors ${
                          isActive
                            ? 'text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>

                {/* Quiet bottom row */}
                <div className="flex items-center justify-between border-t border-border pt-5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <div className="flex items-center gap-6">
                    <a
                      href="https://www.instagram.com/ak_deez/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-foreground"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.tiktok.com/@glitchstudioz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-foreground"
                    >
                      TikTok
                    </a>
                  </div>
                  <ThemeToggle variant="default" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
