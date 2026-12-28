'use client';

import { useState } from 'react';
import Link from 'next/link';
import { site, primaryNav } from '@/lib/site';
import Icon from '@/components/Icon';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-obsidian border-b border-obsidian-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          {/* The real BC monogram, taken from the supplied logo. The ivory on
              it is the theme ivory rather than the logo's black: the header
              sits on #090C11, where the black version measures 1.07:1 and is
              invisible. The gold is the logo's own #9F7321, which measures
              4.61:1 there and needs no change. public/images/monogram-dark.png
              is the untouched black version for light backgrounds. */}
          <img
            src="/images/monogram-light.png"
            alt=""
            aria-hidden="true"
            width={166}
            height={200}
            className="h-10 w-auto shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-widest uppercase text-ivory truncate">
              {site.name}
            </span>
            <span className="hidden sm:block text-xs text-ivory-muted tracking-wider uppercase">
              {site.tagline}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ivory-muted hover:text-ivory transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {site.phone && (
            <a
              href={site.phoneHref}
              className="hidden xl:flex items-center gap-2 text-sm text-ivory-muted hover:text-ivory tabular-nums transition-colors"
            >
              <Icon name="call" className="text-base text-champagne" />
              <span>{site.phone}</span>
            </a>
          )}
          <Link
            href="/booking"
            className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-xs sm:text-sm px-3 sm:px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
          >
            Get a Flat Rate
          </Link>

          {/* Mobile menu toggle — the old site had no way to reach the nav
              on a phone, which hid every internal link from most visitors. */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-obsidian-border text-ivory hover:border-champagne transition-colors"
          >
            <Icon name={open ? 'close' : 'menu'} className="text-xl" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="lg:hidden border-t border-obsidian-border bg-obsidian-elevated"
        >
          <ul className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-ivory-muted hover:text-ivory transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-obsidian-border mt-2">
              {site.phone ? (
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2 py-3 text-base text-ivory font-semibold tabular-nums"
                >
                  <Icon name="call" className="text-base text-champagne" />
                  {site.phone}
                </a>
              ) : (
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 py-3 text-base text-ivory font-semibold"
                >
                  <Icon name="mail" className="text-base text-champagne" />
                  {site.email}
                </a>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
