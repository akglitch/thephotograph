'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/ak_deez/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@glitchstudioz' },
];

function SocialIcon({ name }) {
  if (name === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[17px] w-[17px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === 'TikTok') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[17px] w-[17px]"
        fill="currentColor"
      >
        <path d="M19.6 7.2a6.6 6.6 0 0 1-4.1-1.4v8.1a6.2 6.2 0 1 1-5.4-6.1v3.3a3 3 0 1 0 2.1 2.9V2h3.3a6.6 6.6 0 0 0 4.1 4.2v1Z" />
      </svg>
    );
  }

  return null;
}

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const isContactPage = pathname?.startsWith('/contact');
  const isWeddingPage = pathname?.startsWith('/wedding');
  const ctaHref = isWeddingPage ? '/contact?event=Wedding' : '/contact';

  return (
    <footer className="border-t border-border bg-muted/45 text-foreground transition-colors duration-500">
      <div className="mx-auto max-w-[1680px] px-6 py-8 md:px-12 md:py-11 lg:px-16">
        {/* Upper Band */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Top bar on mobile: Logo left + Social icons right */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              aria-label="glitchStudioz home"
              className="brand-logo-frame footer-brand-logo shrink-0 opacity-90 transition-opacity hover:opacity-100"
            >
              <Image
                src="/logo.png"
                alt="glitchStudioz"
                width={1819}
                height={2551}
                className="brand-logo-image"
              />
            </Link>

            {/* Mobile social icons */}
            <div className="flex items-center gap-1 sm:hidden">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Editorial CTA */}
          {isContactPage ? (
            <a
              href="mailto:glitchstudioz@outlook.com"
              className="group flex w-full items-center justify-between gap-3 border-t border-border pt-4 font-serif text-xl font-light italic tracking-tight text-foreground transition-opacity hover:opacity-70 sm:w-auto sm:border-t-0 sm:pt-0 sm:text-3xl"
            >
              <span className="truncate">glitchstudioz@outlook.com</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-lg not-italic text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground sm:text-xl"
              >
                &rarr;
              </span>
            </a>
          ) : (
            <Link
              href={ctaHref}
              className="group flex w-full items-center justify-between gap-4 border-t border-border pt-4 sm:w-auto sm:justify-end sm:gap-5 sm:border-t-0 sm:pt-0"
            >
              <span className="font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl md:text-4xl">
                Let&apos;s create{' '}
                <em className="font-light text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                  together.
                </em>
              </span>

              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-sm text-foreground transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background sm:h-10 sm:w-10">
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </span>
            </Link>
          )}
        </div>

        {/* Mobile Bottom Layout (< sm) */}
        <div className="mt-5 space-y-3 border-t border-border pt-4 sm:hidden">
          <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
            <a
              href="mailto:glitchstudioz@outlook.com"
              className="truncate text-foreground/85 transition-colors hover:text-foreground"
            >
              glitchstudioz@outlook.com
            </a>
            <a
              href="https://wa.me/233209742331"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 transition-colors hover:text-foreground"
            >
              +233 20 974 2331
            </a>
          </div>

          <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
            &copy; {year} glitchStudioz
          </p>
        </div>

        {/* Tablet & Desktop Bottom Row (>= sm) */}
        <div className="mt-7 hidden items-center justify-between gap-4 border-t border-border pt-5 text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:flex">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>&copy; {year} glitchStudioz</span>
            <span className="text-border">&bull;</span>
            <a
              href="mailto:glitchstudioz@outlook.com"
              className="lowercase tracking-[0.12em] text-foreground/85 transition-colors hover:text-foreground"
            >
              glitchstudioz@outlook.com
            </a>
            <span className="text-border">&bull;</span>
            <a
              href="https://wa.me/233209742331"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              +233 20 974 2331
            </a>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/85 transition-colors hover:text-foreground"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
