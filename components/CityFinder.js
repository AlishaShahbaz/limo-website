'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { cities } from '@/lib/cities';

/* The city list and its search, driven by lib/cities.js. The old markup
   hard-coded five cards that all linked to Philadelphia, and its search box
   was wired to a script the rebuild removed, so typing did nothing. */
export default function CityFinder() {
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter((c) =>
      [c.cityName, c.stateName, c.stateAbbr, c.airport.code, c.airport.name]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <>
      <div className="relative max-w-md w-full">
        <span
          className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-ivory-muted pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <label htmlFor="city-search" className="sr-only">
          Search city or airport code
        </label>
        <input
          id="city-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city or airport code (e.g. PHL)"
          className="w-full bg-obsidian-elevated border border-obsidian-border rounded-xl pl-12 pr-4 py-3.5 text-sm text-ivory placeholder:text-ivory-muted focus:border-champagne focus:ring-0 outline-none transition-colors"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mt-8 mb-6">
        <p className="text-base text-ivory-muted leading-relaxed max-w-2xl">
          Five metros, each with its own airport, routes and flat rates. Chauffeurs are
          supplied by licensed, insured local operators in each city.
        </p>
        <span className="text-sm text-ivory-muted tabular-nums shrink-0">
          {matches.length === cities.length
            ? `${cities.length} cities`
            : `${matches.length} of ${cities.length}`}
        </span>
      </div>

      {matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {matches.map((c) => (
            <Link
              key={`${c.stateSlug}/${c.citySlug}`}
              href={`/${c.stateSlug}/${c.citySlug}`}
              className="bg-obsidian-elevated border border-obsidian-border hover:border-champagne rounded-xl p-5 flex items-start justify-between gap-4 transition-colors"
            >
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold text-ivory">
                  {c.cityName}, {c.stateAbbr}
                </h3>
                <p className="text-xs text-ivory-muted mt-1 leading-relaxed">
                  {c.airport.name} ({c.airport.code})
                </p>
                {c.airport.hasPage && (
                  <p className="text-xs text-ivory-muted mt-2">
                    Airport page available
                  </p>
                )}
              </div>
              <span
                className="material-symbols-outlined text-ivory-muted shrink-0"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="border border-obsidian-border rounded-xl px-6 py-12 text-center">
          <p className="text-base text-ivory-muted">
            No city matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 text-sm font-semibold text-champagne hover:underline"
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
