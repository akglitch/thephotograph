'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SideNav from './SideNav';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { name: 'Index', href: '/' },
  { name: 'Collection', href: '/gallery' },
  { name: 'Weddings', href: '/wedding' },
  { name: 'Inquire', href: '/contact' },
];

export default function Navigation({ transparent = false }) {
  const pathname = usePathname();

  if (transparent) {
    return (
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-20 max-w-[1680px] items-center justify-between px-6 md:px-12 lg:px-16">
          <Link href="/" aria-label="glitchStudioz home" className="home-brand-frame">
            <Image
              src="/logo.png"
              alt="glitchStudioz"
              fill
              priority
              loading="eager"
              sizes="160px"
              className="home-brand-image"
            />
          </Link>

          <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-white/90 md:flex">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 transition-opacity hover:opacity-70 ${
                    isActive ? 'text-white' : 'text-white/75'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-white" />
                  )}
                </Link>
              );
            })}
            <ThemeToggle variant="light" />
          </nav>

          <div className="md:hidden">
            <SideNav variant="light" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 h-20 shrink-0 border-b border-border bg-background/95 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between px-6 md:px-12 lg:px-16">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="glitchStudioz home" className="brand-logo-frame nav-brand-logo">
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
          <span className="hidden border-l border-border pl-6 text-[10px] uppercase tracking-[0.24em] text-muted-foreground lg:inline-block">
            Kwaku Ntiri &bull; Accra, Ghana
          </span>
        </div>

        <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[0.2em] md:flex">
          {navLinks.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            if (item.href === '/contact') {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border px-5 py-2.5 text-[10px] tracking-[0.24em] transition-colors duration-300 ${
                    isActive
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-foreground/80 text-foreground hover:bg-foreground hover:text-background'
                  }`}
                >
                  {item.name}
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-px bg-foreground" />
                )}
              </Link>
            );
          })}
          <ThemeToggle variant="default" />
        </nav>

        <div className="md:hidden">
          <SideNav variant="default" />
        </div>
      </div>
    </header>
  );
}
