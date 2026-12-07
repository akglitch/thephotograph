'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Index', href: '/' },
  { name: 'Collection', href: '/gallery' },
  { name: 'Weddings', href: '/wedding' },
  { name: 'Inquire', href: '/contact' },
];

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/ak_deez/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@glitchstudioz' },
];

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const isContactPage = pathname?.startsWith('/contact');
  const isWeddingPage = pathname?.startsWith('/wedding');
  const ctaHref = isWeddingPage ? '/contact?event=Wedding' : '/contact';

  return (
    <footer className="border-t border-border bg-muted/45 text-foreground transition-colors duration-500">
      <div className="mx-auto max-w-[1680px] px-6 py-9 md:px-12 md:py-11 lg:px-16">
        {/* Compact Upper Band: Logo + Editorial CTA */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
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

          {isContactPage ? (
            <a
              href="mailto:glitchstudioz@outlook.com"
              className="group inline-flex items-center gap-3 font-serif text-2xl font-light italic tracking-tight text-foreground transition-opacity hover:opacity-70 sm:text-3xl"
            >
              <span>glitchstudioz@outlook.com</span>
              <span
                aria-hidden="true"
                className="text-xl not-italic text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground"
              >
                &rarr;
              </span>
            </a>
          ) : (
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-4 sm:gap-5"
            >
              <span className="font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl md:text-4xl">
                Let&apos;s create{' '}
                <em className="font-light text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                  together.
                </em>
              </span>

              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-sm text-foreground transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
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

        {/* Compact Single Bottom Row */}
        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-border pt-5 text-[10px] uppercase tracking-[0.22em] text-muted-foreground lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>&copy; {year} glitchStudioz</span>
            <span className="hidden text-border sm:inline">&bull;</span>
            <a
              href="mailto:glitchstudioz@outlook.com"
              className="lowercase tracking-[0.12em] text-foreground/85 transition-colors hover:text-foreground"
            >
              glitchstudioz@outlook.com
            </a>
            <span className="hidden text-border sm:inline">&bull;</span>
            <a
              href="https://wa.me/233209742331"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              +233 20 974 2331
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
            <span className="hidden h-3 w-px bg-border sm:inline-block" />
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
